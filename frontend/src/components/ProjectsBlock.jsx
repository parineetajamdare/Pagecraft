
function ProjectsBlock(props) {
  if (props.isPreview) {
    return (
      <section>
        <h2>{props.title}</h2>

        {props.projects.map((project, index) => (
          <div key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </a>
            )}
          </div>
        ))}
      </section>
    )
  }

  return (
    <section>
      <input
        value={props.title}
        onChange={(event) =>
          props.onChange(props.id, 'title', event.target.value)
        }
      />

      {props.projects.map((project, index) => (
        <div key={index}>
          <input
            value={project.title}
            placeholder={`Project ${index + 1} title`}
            onChange={(event) => {
              let updatedProjects = props.projects.map((item, itemIndex) =>
                itemIndex === index
                  ? { ...item, title: event.target.value }
                  : item
              )

              props.onChange(props.id, 'projects', updatedProjects)
            }}
          />

          <textarea
            value={project.description}
            placeholder="Project description"
            onChange={(event) => {
              let updatedProjects = props.projects.map((item, itemIndex) =>
                itemIndex === index
                  ? { ...item, description: event.target.value }
                  : item
              )

              props.onChange(props.id, 'projects', updatedProjects)
            }}
          />

          <input
            type="url"
            value={project.link}
            placeholder="Project URL (e.g. GitHub)"
            onChange={(event) => {
              let updatedProjects = props.projects.map((item, itemIndex) =>
                itemIndex === index
                  ? { ...item, link: event.target.value }
                  : item
              )

              props.onChange(props.id, 'projects', updatedProjects)
            }}
          />

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          )}
        </div>
      ))}

      <button
        onClick={() => {
          let updatedProjects = [
            ...props.projects,
            {
              title: '',
              description: '',
              link: ''
            }
          ]

          props.onChange(props.id, 'projects', updatedProjects)
        }}
      >
        Add Project
      </button>
    </section>
  )
}

export default ProjectsBlock
