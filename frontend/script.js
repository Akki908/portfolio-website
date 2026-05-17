const projects = [
  {
    title: "WasteZero Project",
    description:
      "A smart waste management platform using Node.js and MongoDB.",
    technologies: ["React", "Node.js", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },

  {
    title: "Personal Portfolio Website",
    description:
      "Full-stack portfolio website with backend integration.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },
];

const container = document.getElementById("project-container");

projects.forEach((project) => {
  const card = document.createElement("div");

  card.classList.add("project-card");

  card.innerHTML = `
  
    <img src="${project.image}" />

    <div class="project-content">

      <h3>${project.title}</h3>

      <p>${project.description}</p>

      <div class="tech">
        ${project.technologies
          .map((tech) => `<span>${tech}</span>`)
          .join("")}
      </div>

    </div>
  
  `;

  container.appendChild(card);
});