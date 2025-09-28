import React, { useState, useEffect, useRef } from 'react';
import { Download, Mail, Phone, MapPin, Linkedin, ExternalLink, Github, Filter, Menu, X, Star, Award, Code, Database, Server, Smartphone } from 'lucide-react';
import { personalInfo, skills, workExperience, projects, education, projectCategories, submitContactForm } from './mock';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';

const EnhancedPortfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const { toast } = useToast();

  // Typing animation words
  const typingWords = ['Senior Full Stack Engineer', 'React.js Expert', 'Node.js Developer', 'Payment Systems Specialist'];

  // Intersection Observer for scroll animations
  const [visibleElements, setVisibleElements] = useState(new Set());
  const observerRef = useRef();

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'All Projects' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Categorize skills
  const skillCategories = {
    'Frontend': skills.filter(skill => skill.category === 'Frontend'),
    'Backend': skills.filter(skill => skill.category === 'Backend'),
    'Database': skills.filter(skill => skill.category === 'Database'),
    'Programming': skills.filter(skill => skill.category === 'Programming'),
    'Mobile': skills.filter(skill => skill.category === 'Mobile'),
    'DevOps': skills.filter(skill => skill.category === 'DevOps')
  };

  // Typing animation effect
  useEffect(() => {
    const currentWord = typingWords[currentWordIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    
    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % typingWords.length);
      } else {
        setTypedText(prev => 
          isDeleting 
            ? prev.slice(0, -1)
            : currentWord.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentWordIndex, typingWords]);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach(el => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Animate skills on scroll
  useEffect(() => {
    if (visibleElements.has('skills-section')) {
      const timer = setTimeout(() => {
        setAnimatedSkills(skills);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [visibleElements]);

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required';
    if (!contactForm.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(contactForm.email)) errors.email = 'Email is invalid';
    if (!contactForm.message.trim()) errors.message = 'Message is required';
    else if (contactForm.message.length < 10) errors.message = 'Message must be at least 10 characters';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      await submitContactForm(contactForm);
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon!",
      });
      setContactForm({ name: '', email: '', message: '' });
      setFormErrors({});
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle download resume
  const handleDownloadResume = () => {
    toast({
      title: "Resume Downloaded!",
      description: "Resume has been downloaded successfully.",
    });
    console.log('Downloading resume...');
  };

  // Get animation class based on visibility
  const getAnimationClass = (elementId, animationType = 'fadeInUp') => {
    return visibleElements.has(elementId) ? `animate-${animationType}` : 'opacity-0';
  };

  return (
    <div className="portfolio">
      <Toaster />
      
      {/* Enhanced Header with Mobile Menu */}
      <header className="fixed top-0 w-full z-50 glass-header">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="heading-4 text-brand-primary">Shiva</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-4">
              <a href="#about" className="nav-link">About</a>
              <a href="#experience" className="nav-link">Experience</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#contact" className="nav-link">Contact</a>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <button onClick={handleDownloadResume} className="btn-secondary py-2 px-4 text-sm">
                <Download className="w-4 h-4 mr-1" />
                CV
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-brand-primary hover:text-brand-hover transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
            
            {/* Desktop Resume Button */}
            <div className="hidden md:block">
              <button onClick={handleDownloadResume} className="btn-secondary">
                <Download className="w-4 h-4 mr-2" />
                Resume
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 p-4 glass-card rounded-lg">
              <div className="flex flex-col space-y-3">
                <a href="#about" className="nav-link text-center" onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#experience" className="nav-link text-center" onClick={() => setMobileMenuOpen(false)}>Experience</a>
                <a href="#projects" className="nav-link text-center" onClick={() => setMobileMenuOpen(false)}>Projects</a>
                <a href="#contact" className="nav-link text-center" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Enhanced Hero Section with Typing Animation */}
      <section className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fadeInUp">
            <h1 className="brand-display mb-6">{personalInfo.name}</h1>
            <div className="body-large mb-8 h-16 flex items-center justify-center">
              <span className="typing-text">
                {typedText}
                <span className="typing-cursor animate-pulse">|</span>
              </span>
            </div>
            <p className="body-medium text-text-secondary mb-12 max-w-3xl mx-auto">
              {personalInfo.summary}
            </p>
            
            {/* Achievement Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="achievement-badge">
                <Award className="w-5 h-5 mr-2" />
                <span>7+ Years Experience</span>
              </div>
              <div className="achievement-badge">
                <Code className="w-5 h-5 mr-2" />
                <span>Full Stack Expert</span>
              </div>
              <div className="achievement-badge">
                <Star className="w-5 h-5 mr-2" />
                <span>Payment Systems</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#contact" className="btn-primary">
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects
              </a>
            </div>
          </div>
        </div>
        
        {/* Enhanced background with particles */}
        <div className="absolute inset-0 -z-10">
          <div className="hero-glass-orb hero-glass-orb-1"></div>
          <div className="hero-glass-orb hero-glass-orb-2"></div>
          <div className="particles-container">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced About Section with Categorized Skills */}
      <section id="about" className="space-96">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div 
              className={getAnimationClass('about-info', 'slideInLeft')}
              data-animate
              id="about-info"
            >
              <h2 className="heading-2 mb-8">About Me</h2>
              <p className="body-medium text-text-secondary mb-6">
                {personalInfo.summary}
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3 text-brand-primary" />
                  <span className="body-small">{personalInfo.location}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-brand-primary" />
                  <span className="body-small">{personalInfo.email}</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-brand-primary" />
                  <span className="body-small">{personalInfo.phone}</span>
                </div>
                <div className="flex items-center">
                  <Linkedin className="w-5 h-5 mr-3 text-brand-primary" />
                  <a href={`https://${personalInfo.linkedin}`} className="body-small hover:text-brand-primary transition-colors">
                    {personalInfo.linkedin}
                  </a>
                </div>
              </div>
            </div>
            
            {/* Enhanced Skills Section with Categories */}
            <div 
              className={getAnimationClass('skills-section', 'fadeInUp')}
              data-animate
              id="skills-section"
            >
              <h3 className="heading-3 mb-8">Technical Expertise</h3>
              <div className="space-y-8">
                {Object.entries(skillCategories).map(([category, categorySkills]) => (
                  categorySkills.length > 0 && (
                    <div key={category} className="skill-category">
                      <div className="flex items-center mb-4">
                        {category === 'Frontend' && <Code className="w-5 h-5 mr-2 text-brand-primary" />}
                        {category === 'Backend' && <Server className="w-5 h-5 mr-2 text-brand-primary" />}
                        {category === 'Database' && <Database className="w-5 h-5 mr-2 text-brand-primary" />}
                        {category === 'Mobile' && <Smartphone className="w-5 h-5 mr-2 text-brand-primary" />}
                        {!['Frontend', 'Backend', 'Database', 'Mobile'].includes(category) && <Star className="w-5 h-5 mr-2 text-brand-primary" />}
                        <h4 className="heading-4 text-sm">{category}</h4>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {categorySkills.map((skill, index) => (
                          <div key={skill.name} className="skill-progress-container">
                            <div className="flex justify-between items-center mb-2">
                              <span className="body-small font-semibold">{skill.name}</span>
                              <span className="caption">{skill.level}%</span>
                            </div>
                            <div className="skill-bar-bg w-full rounded-full h-3">
                              <div 
                                className="skill-bar-fill h-3 rounded-full transition-all duration-1000 ease-out"
                                style={{ 
                                  width: visibleElements.has('skills-section') ? `${skill.level}%` : '0%',
                                  animationDelay: `${index * 150}ms`
                                }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Experience Section with Timeline */}
      <section id="experience" className="space-96 bg-bg-card/30">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Professional Journey</h2>
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-primary via-secondary-olive to-brand-primary opacity-50"></div>
            
            {workExperience.map((job, index) => (
              <div key={job.id} className="mb-12 last:mb-0 relative">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-brand-primary rounded-full border-4 border-bg-page z-10"></div>
                
                <div 
                  className={`ml-16 card p-8 ${getAnimationClass(`job-${job.id}`, 'fadeInUp')}`}
                  data-animate
                  id={`job-${job.id}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="heading-4 mb-2">{job.title}</h3>
                      <p className="body-medium text-brand-primary mb-2">{job.company}</p>
                      <p className="caption">{job.period} • {job.location}</p>
                    </div>
                    {job.current && (
                      <span className="inline-block px-3 py-1 bg-brand-primary text-text-inverse text-xs font-semibold rounded-full uppercase mt-4 md:mt-0 animate-pulse">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <ul className="space-y-2 mb-4">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx} className="body-small text-text-secondary flex items-start">
                        <span className="text-brand-primary mr-2 mt-1 flex-shrink-0">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  
                  {job.technologies && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-secondary-olive text-brand-primary text-xs rounded-full hover:bg-brand-primary hover:text-text-inverse transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section */}
      <section id="projects" className="space-96">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Featured Projects</h2>
          
          {/* Enhanced Project Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
              >
                <Filter className="w-4 h-4 inline mr-2" />
                {category}
              </button>
            ))}
          </div>

          {/* Enhanced Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`card overflow-hidden project-card ${getAnimationClass(`project-${project.id}`, 'fadeInUp')}`}
                data-animate
                id={`project-${project.id}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-48 overflow-hidden relative group">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-page/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex space-x-2">
                      <button className="btn-primary py-2 px-4 text-sm">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </button>
                      <button className="btn-secondary py-2 px-4 text-sm">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="heading-4">{project.title}</h3>
                    <span className="caption text-brand-primary bg-secondary-olive px-2 py-1 rounded">
                      {project.period.split(' - ')[0]}
                    </span>
                  </div>
                  
                  <p className="body-small text-text-secondary mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <ul className="space-y-1 mb-4">
                    {project.achievements.slice(0, 2).map((achievement, idx) => (
                      <li key={idx} className="text-sm text-text-secondary flex items-start">
                        <span className="text-brand-primary mr-2 mt-1 flex-shrink-0">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-secondary-olive text-brand-primary text-xs rounded hover:bg-brand-primary hover:text-text-inverse transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <button className="btn-secondary w-full group">
                    <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-45 transition-transform" />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="space-96 bg-bg-card/30">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Education</h2>
          <div className="max-w-2xl mx-auto">
            <div 
              className={`card p-8 text-center ${getAnimationClass('education', 'fadeInUp')}`}
              data-animate
              id="education"
            >
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-brand-primary" />
              </div>
              <h3 className="heading-3 mb-4">{education.degree}</h3>
              <p className="body-medium text-brand-primary mb-2">{education.field}</p>
              <p className="body-small text-text-secondary mb-2">{education.institution}</p>
              <p className="caption">{education.period} • {education.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section with Better Validation */}
      <section id="contact" className="space-96">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Let's Build Something Amazing</h2>
          <div className="max-w-2xl mx-auto">
            <div 
              className={`card p-8 ${getAnimationClass('contact-form', 'fadeInUp')}`}
              data-animate
              id="contact-form"
            >
              <p className="body-medium text-center text-text-secondary mb-8">
                Ready to discuss your next project? Let's connect and build something amazing together!
              </p>
              
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block body-small font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => {
                      setContactForm({ ...contactForm, name: e.target.value });
                      if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                    }}
                    className={`glass-input w-full ${formErrors.name ? 'border-red-500' : ''}`}
                    placeholder="Your full name"
                  />
                  {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
                </div>
                
                <div>
                  <label className="block body-small font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => {
                      setContactForm({ ...contactForm, email: e.target.value });
                      if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                    }}
                    className={`glass-input w-full ${formErrors.email ? 'border-red-500' : ''}`}
                    placeholder="your.email@example.com"
                  />
                  {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                </div>
                
                <div>
                  <label className="block body-small font-semibold mb-2">Message *</label>
                  <textarea
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => {
                      setContactForm({ ...contactForm, message: e.target.value });
                      if (formErrors.message) setFormErrors({ ...formErrors, message: '' });
                    }}
                    className={`glass-input w-full resize-none ${formErrors.message ? 'border-red-500' : ''}`}
                    placeholder="Tell me about your project or just say hello!"
                  />
                  <div className="flex justify-between items-center mt-1">
                    {formErrors.message && <p className="text-red-500 text-sm">{formErrors.message}</p>}
                    <p className="text-text-secondary text-xs ml-auto">
                      {contactForm.message.length}/500
                    </p>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full relative overflow-hidden"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-text-inverse mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Mail className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="glass-footer">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center">
            <div className="mb-6">
              <h3 className="heading-4 mb-4">Ready to Work Together?</h3>
              <p className="body-small text-text-secondary mb-4">
                Let's create something extraordinary. Reach out and let's discuss your ideas.
              </p>
            </div>
            <div className="flex justify-center space-x-6 mb-8">
              <a href={`mailto:${personalInfo.email}`} className="social-link">
                <Mail className="w-6 h-6" />
              </a>
              <a href={`https://${personalInfo.linkedin}`} className="social-link">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="social-link">
                <Github className="w-6 h-6" />
              </a>
            </div>
            <p className="body-small text-text-secondary">
              © 2024 {personalInfo.name}. Crafted with ❤️ using React & Node.js
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EnhancedPortfolio;