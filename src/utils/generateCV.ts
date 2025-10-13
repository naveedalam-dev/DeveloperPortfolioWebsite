import { jsPDF } from 'jspdf';

export const generateCV = () => {
  const doc = new jsPDF();
  
  // Note: jsPDF has limited font support. Using 'times' which renders cleanly
  // For true Roboto support, would need to embed font files
  
  // Set font sizes
  const titleSize = 20;
  const headingSize = 14;
  const subheadingSize = 12;
  const bodySize = 10;
  
  let yPos = 20;
  
  // Header
  doc.setFontSize(titleSize);
  doc.setFont('times', 'bold');
  doc.text('NAVEED ALAM', 105, yPos, { align: 'center' });
  
  yPos += 10;
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('Email: contact@naveedalam.dev | Phone: +92 306 2255235', 105, yPos, { align: 'center' });
  
  yPos += 5;
  doc.text('Location: Islamabad, Pakistan | LinkedIn: linkedin.com/in/naveedalam-dev', 105, yPos, { align: 'center' });
  
  yPos += 5;
  doc.text('Portfolio: www.naveedalam.dev', 105, yPos, { align: 'center' });
  
  yPos += 15;
  
  // Professional Summary
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Professional Summary', 20, yPos);
  yPos += 7;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  const summary = 'Full Stack Web Developer with 4+ years of experience designing and developing scalable, responsive, and user-focused websites and web applications. Skilled in front-end and back-end development using HTML, CSS, JavaScript, React, PHP, and MySQL. Experienced in API integration, database management, and performance optimization. Recognized for clean code, problem-solving, and delivering reliable digital solutions for global clients.';
  const splitSummary = doc.splitTextToSize(summary, 170);
  doc.text(splitSummary, 20, yPos);
  yPos += splitSummary.length * 5 + 5;
  
  // Core Skills
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Core Skills', 20, yPos);
  yPos += 7;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('Frontend: HTML, CSS, JavaScript, React, Next.js, Bootstrap', 20, yPos);
  yPos += 5;
  doc.text('Backend: PHP, MySQL, API Integration, Node.js', 20, yPos);
  yPos += 5;
  doc.text('Tools: Git, VS Code, cPanel, WordPress', 20, yPos);
  yPos += 5;
  doc.text('IT Support: Windows, Microsoft 365, Network Troubleshooting, Endpoint Security', 20, yPos);
  yPos += 10;
  
  // Certifications
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Certifications', 20, yPos);
  yPos += 7;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('• Foundations of User Experience (UX) Design', 20, yPos);
  yPos += 5;
  doc.text('• Foundations of Cybersecurity', 20, yPos);
  yPos += 5;
  doc.text('• IBM Full Stack Software Developer', 20, yPos);
  yPos += 5;
  doc.text('• M365 Administration (in progress)', 20, yPos);
  yPos += 10;
  
  // Professional Experience
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Professional Experience', 20, yPos);
  yPos += 7;
  
  // Job 1
  doc.setFontSize(subheadingSize);
  doc.setFont('times', 'bold');
  doc.text('U Designer - Web Developer (2023 - 2025)', 20, yPos);
  yPos += 6;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('• Designed and developed responsive websites and web applications using modern', 20, yPos);
  yPos += 5;
  doc.text('  technologies (React, PHP, MySQL).', 20, yPos);
  yPos += 5;
  doc.text('• Optimized site performance and implemented secure coding practices for data protection.', 20, yPos);
  yPos += 5;
  doc.text('• Collaborated with clients to gather requirements and provided ongoing support and training.', 20, yPos);
  yPos += 5;
  doc.text('• Improved page load speed by up to 30% through performance optimization techniques.', 20, yPos);
  yPos += 8;
  
  // Job 2
  doc.setFontSize(subheadingSize);
  doc.setFont('times', 'bold');
  doc.text('PUBGSTUFF - Technical Support & Web Developer (2021 - 2023)', 20, yPos);
  yPos += 6;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('• Provided IT support for hardware/software troubleshooting across Windows environments.', 20, yPos);
  yPos += 5;
  doc.text('• Designed and maintained responsive websites and business web applications.', 20, yPos);
  yPos += 5;
  doc.text('• Installed and configured Microsoft 365 applications for enterprise use.', 20, yPos);
  yPos += 5;
  doc.text('• Configured and troubleshot IoT and CCTV systems for business clients.', 20, yPos);
  yPos += 5;
  doc.text('• Authored technical documentation and internal knowledgebase guides.', 20, yPos);
  yPos += 10;
  
  // Education
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Education', 20, yPos);
  yPos += 7;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('• Diploma in Information Technology - Khyber Pakhtunkhwa Board of Technical &', 20, yPos);
  yPos += 5;
  doc.text('  Commerce Education (2022 - 2023)', 20, yPos);
  yPos += 5;
  doc.text('• BS Software Engineering - The University of Lahore, Islamabad Campus (2016 - 2021)', 20, yPos);
  yPos += 5;
  doc.text('• FSC General Science - BISE Malakand (2014 - 2016)', 20, yPos);
  yPos += 10;
  
  // Languages
  doc.setFontSize(headingSize);
  doc.setFont('times', 'bold');
  doc.text('Languages', 20, yPos);
  yPos += 7;
  
  doc.setFontSize(bodySize);
  doc.setFont('times', 'normal');
  doc.text('• English, Urdu, Pashto', 20, yPos);
  
  // Save the PDF
  doc.save('Naveed-Alam-WEB-Developer-CV.pdf');
};
