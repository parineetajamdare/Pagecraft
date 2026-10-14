let portfolioSchema = {
    title: `My Portfolio`,
    theme:{
        font: `Arial`,
        colorSchema: `light`
    },
    blocks:[
        {
            id: `block-1`,
            type: `header`,
            content: {
                name: 'Parineeta',
                title: `Java Developer`
            }
        },
        {
            id: 'block-2',
            type: 'about',
            content: {
                text: 'I am a developer who enjoys building web applications.'
            }
        },
        {
            id: 'block-3',
            type: 'projects',
            content: {
                title: 'My Projects',
                projects:[]
            }
        }

    ]
}

export default portfolioSchema