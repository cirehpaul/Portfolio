import content from './content.js'

const currentJob = content.experience.find(job => job.current)

export function getPortfolioAnswer(question) {
  const text = question.toLowerCase().trim()
  const aboutCire = /\b(cire|he|his|him|portfolio)\b/.test(text)
  const talksAbout = (pattern, direct) => direct.test(text) || (aboutCire && pattern.test(text))

  if (/^(hi|hello|hey|kamusta|kumusta)[!.\s]*$/.test(text)) {
    return 'Hi! What would you like to know?'
  }
  if (/^(thanks|thank you|salamat)[!.\s]*$/.test(text)) return 'You’re welcome!'
  if (/^(tell me a joke|joke)[!.?\s]*$/.test(text)) {
    return 'Why did the developer bring a ladder to work? They wanted to reach the next level.'
  }
  if (!/[\p{L}\p{N}]/u.test(text)) return 'Could you tell me what you’d like to ask?'
  if (/\bis (?:cire|he) (?:single|married|dating)\b/.test(text)) {
    return 'Cire’s portfolio does not include his relationship status.'
  }
  if (talksAbout(/\b(phone|mobile number|contact number)\b/, /^(phone|phone number|mobile number)[?.\s]*$/)) {
    return 'Cire’s phone number is **' + content.contact.phone + '**.'
  }
  if (talksAbout(/\b(email|e-mail)\b/, /^(email|email address)[?.\s]*$/)) {
    return 'Cire’s email is **' + content.contact.email + '**.'
  }
  if (talksAbout(/\b(contact|linkedin|github|reach)\b/, /^(contact|contact info|linkedin|github)[?.\s]*$/)) {
    return [
      '**Email:** ' + content.contact.email,
      '**Phone:** ' + content.contact.phone,
      '**LinkedIn:** ' + content.contact.linkedinUrl,
      '**GitHub:** ' + content.contact.githubUrl
    ].join('\n')
  }
  if (aboutCire && /\b(?:can|could|hire|available)\b/.test(text) && /\b(?:build\w*|develop\w*|help)\b/.test(text)) {
    return 'Cire has built internal reporting systems, web apps, and Android apps. To discuss your project or ask about his availability, email **'
      + content.contact.email + '**.'
  }

  const numberedProject = text.match(/\bproject\s*(?:number\s*)?#?\s*(\d{1,2})\b/)
  const asksAboutCore = /^(?:(?:tell me about|what is) )?(?:the )?core(?: project)?[?.\s]*$/.test(text)
  const project = numberedProject
    ? content.projects.find(item => item.id === Number(numberedProject[1]))
    : content.projects.find(item => item.title === 'CORE' ? asksAboutCore : text.includes(item.title.toLowerCase()))
  if (project) {
    return [
      '**' + project.title + '**',
      project.description,
      '**Role:** ' + project.role,
      '**Technologies:** ' + project.tech.join(', '),
      project.liveUrl
    ].filter(Boolean).join('\n')
  }
  if (talksAbout(/\b(projects?|built)\b/, /^(work projects|part[- ]time projects|projects)[?.\s]*$/)) {
    const category = /part[- ]time/.test(text) ? 'part-time' : /work projects/.test(text) ? 'work' : null
    const projects = content.projects.filter(item => !category || item.category === category)
    return projects.map(item => String(item.id).padStart(2, '0') + '. **' + item.title + '** — ' + item.subtitle).join('\n')
  }
  const activityGroup = currentJob.activityGroups.find(group => text.includes(group.title.toLowerCase()))
  if (activityGroup || talksAbout(/\b(current|now|equitable|equicom)\b/, /^(current role|current job)[?.\s]*$/)) {
    const groups = activityGroup ? [activityGroup] : currentJob.activityGroups
    return '**' + currentJob.title + '** at ' + currentJob.company + ' (' + currentJob.period + ').\n\n'
      + groups.map(({ title, items }) => '**' + title + '**\n' + items.map(item => '• ' + item).join('\n')).join('\n\n')
  }
  if (talksAbout(/\b(experience|jobs|work history)\b/, /^experience[?.\s]*$/)) {
    return content.experience.map(job => '**' + job.title + '** — ' + job.company + '\n' + job.period).join('\n\n')
  }
  if (talksAbout(/\b(skills|expertise|technologies|tools)\b/, /^(technical skills|professional skills|skills)[?.\s]*$/)) {
    if (/professional skills/.test(text)) return content.skills.professional.map(skill => '• ' + skill).join('\n')
    return content.skills.categories.map(item => '**' + item.name + '**: ' + item.items.join(', ')).join('\n\n')
  }
  if (talksAbout(/\b(certifications|certificates)\b/, /^(certifications|certificates)(?:\s+20\d{2})?[?.\s]*$/)) {
    const year = text.match(/\b20\d{2}\b/)?.[0]
    if (year) {
      const certifications = content.certifications[year]
      return certifications
        ? certifications.map(item => '• ' + item).join('\n')
        : 'The portfolio does not list certifications for ' + year + '.'
    }
    return Object.entries(content.certifications).reverse()
      .map(([year, items]) => '**' + year + '**: ' + items.length + ' certifications').join('\n')
  }
  if (talksAbout(/\b(education|degree|school|university)\b/, /^(education|degree)[?.\s]*$/)) {
    return content.education.map(entry => '**' + entry.institution + '**' + (entry.degree ? ' — ' + entry.degree : '')).join('\n')
  }
  if (talksAbout(/\b(resume|résumé|cv)\b/, /^(resume|résumé|cv)[?.\s]*$/)) {
    return 'Use **Download Resume** at the top of the portfolio.\n' + content.hero.resume
  }
  if (/\b(?:who is|tell me about) (?:cire|him)\b|\b(?:cire['’]s|his) background\b/.test(text)) {
    return 'From Cire’s professional summary:\n\n' + content.about.summary
  }
  return null
}
