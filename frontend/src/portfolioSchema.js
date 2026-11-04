
let portfolioSchema = {
  title: `My Portfolio`,
  theme: {
    font: `Arial`,
    colorSchema: `light`
  },
  blocks: [
    {
      id: `block-1`,
      type: `header`,
      content: {
        name: `Your Name`,
        title: `Your Professional Title`
      }
    },
    {
      id: `block-2`,
      type: `about`,
      content: {
        text: `Write a short introduction about yourself, your background, skills, and career interests.`
      }
    },
    {
      id: `block-3`,
      type: `projects`,
      content: {
        title: `My Projects`,
        projects: []
      }
    }
  ]
}

export default portfolioSchema
