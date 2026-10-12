
import { useDrag } from 'react-dnd'

function DraggableBlock({ type, onAddBlock }) {
  let [{ isDragging }, drag] = useDrag(() => ({
    type: 'PORTFOLIO_BLOCK',
    item: { blockType: type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  }))

  return (
    <button
      ref={drag}
      onClick={() => onAddBlock(type)}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab'
      }}
    >
      {type}
    </button>
  )
}

export default DraggableBlock
