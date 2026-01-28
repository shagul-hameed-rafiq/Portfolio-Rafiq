import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      category: 'Languages & Frameworks',
      skills: [
        'Python',
        'JavaScript (ES6+)',
        'TypeScript',
        'HTML / CSS',
        'C#',
        '.NET',
        'Flask',
        'React',
        'Node.js',
        'Express.js'
      ]
    },
    {
      category: 'Styling & Tools',
      skills: [
        'Tailwind CSS',
        'Git & GitHub',
        'Docker',
        'MongoDB',
        'SQL'
      ]
    },
    {
      category: 'AI & Data',
      skills: [
        'scikit-learn',
        'Data Preprocessing',
        'API Development'
      ]
    },
    {
      category: 'Professional Skills',
      skills: [
        'Problem Solving',
        'Clean Code Practices',
        'Communication',
        'Teamwork'
      ]
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
