import React, { useState, useEffect } from 'react';
import { Download, Mail, Phone, MapPin, Linkedin, ExternalLink, Github, Filter } from 'lucide-react';
import { personalInfo, skills, workExperience, projects, education, projectCategories, submitContactForm } from './mock';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState([]);
  const { toast } = useToast();

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'All Projects' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Animate skills on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSkills(skills);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitContactForm(contactForm);
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon!",
      });
      setContactForm({ name: '', email: '', message: '' });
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
    // Mock download functionality
    console.log('Downloading resume...');
  };

  return (
    <div className="portfolio">
      <Toaster />
      
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-header">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="heading-4 text-brand-primary">Shiva</div>
            <div className="hidden md:flex space-x-4">
              <a href="#about" className="nav-link">About</a>
              <a href="#experience" className="nav-link">Experience</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#contact" className="nav-link">Contact</a>
            </div>
            <button onClick={handleDownloadResume} className="btn-secondary">
              <Download className="w-4 h-4 mr-2" />
              Resume
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fadeInUp">
            <h1 className="brand-display mb-6">{personalInfo.name}</h1>
            <p className="body-large mb-8 max-w-2xl mx-auto">{personalInfo.title}</p>
            <p className="body-medium text-text-secondary mb-12 max-w-3xl mx-auto">
              {personalInfo.summary}
            </p>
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
        
        {/* Animated background elements with glassmorphism */}
        <div className="absolute inset-0 -z-10">
          <div className="hero-glass-orb hero-glass-orb-1"></div>
          <div className="hero-glass-orb hero-glass-orb-2"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-96">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-slideInLeft">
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
            
            {/* Skills Section */}
            <div className="animate-fadeInUp">
              <h3 className="heading-3 mb-8">Technical Skills</h3>
              <div className="space-y-4">
                {animatedSkills.map((skill, index) => (
                  <div key={skill.name} className="skill-progress-container">
                    <div className="flex justify-between items-center mb-2">
                      <span className="body-small font-semibold">{skill.name}</span>
                      <span className="caption">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg w-full rounded-full h-3">
                      <div 
                        className="skill-bar-fill h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 100}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="space-96 bg-bg-card/30">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Work Experience</h2>
          <div className="max-w-4xl mx-auto">
            {workExperience.map((job, index) => (
              <div key={job.id} className="mb-12 last:mb-0">
                <div className="card p-8 animate-fadeInUp" style={{ animationDelay: `${index * 200}ms` }}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="heading-4 mb-2">{job.title}</h3>
                      <p className="body-medium text-brand-primary mb-2">{job.company}</p>
                      <p className="caption">{job.period} • {job.location}</p>
                    </div>
                    {job.current && (
                      <span className="inline-block px-3 py-1 bg-brand-primary text-text-inverse text-xs font-semibold rounded-full uppercase mt-4 md:mt-0">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <ul className="space-y-2 mb-4">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx} className="body-small text-text-secondary flex items-start">
                        <span className="text-brand-primary mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  
                  {job.technologies && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-secondary-olive text-brand-primary text-xs rounded-full">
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

      {/* Projects Section */}
      <section id="projects" className="space-96">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Featured Projects</h2>
          
          {/* Project Filter */}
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

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="card overflow-hidden animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="heading-4">{project.title}</h3>
                    <span className="caption text-brand-primary">{project.period}</span>
                  </div>
                  
                  <p className="body-small text-text-secondary mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <ul className="space-y-1 mb-4">
                    {project.achievements.slice(0, 2).map((achievement, idx) => (
                      <li key={idx} className="text-sm text-text-secondary flex items-start">
                        <span className="text-brand-primary mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-secondary-olive text-brand-primary text-xs rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <button className="btn-secondary w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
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
            <div className="card p-8 text-center animate-fadeInUp">
              <h3 className="heading-3 mb-4">{education.degree}</h3>
              <p className="body-medium text-brand-primary mb-2">{education.field}</p>
              <p className="body-small text-text-secondary mb-2">{education.institution}</p>
              <p className="caption">{education.period} • {education.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="space-96">
        <div className="container mx-auto px-6">
          <h2 className="heading-2 text-center mb-16">Get In Touch</h2>
          <div className="max-w-2xl mx-auto">
            <div className="card p-8 animate-fadeInUp">
              <p className="body-medium text-center text-text-secondary mb-8">
                Ready to discuss your next project? Let's connect and build something amazing together!
              </p>
              
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block body-small font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="glass-input w-full"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label className="block body-small font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="glass-input w-full"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block body-small font-semibold mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="glass-input w-full resize-none"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? 'Sending...' : (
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

      {/* Footer */}
      <footer className="glass-footer">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center">
            <p className="body-small text-text-secondary mb-4">
              © 2024 {personalInfo.name}. Built with React & Node.js
            </p>
            <div className="flex justify-center space-x-6">
              <a href={`mailto:${personalInfo.email}`} className="text-text-secondary hover:text-brand-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href={`https://${personalInfo.linkedin}`} className="text-text-secondary hover:text-brand-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;