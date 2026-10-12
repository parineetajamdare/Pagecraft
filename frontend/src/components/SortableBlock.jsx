import { useDrag, useDrop } from 'react-dnd'

function SortableBlock({ id, index, moveBlock, children}){
       
let [{ isDragging }, drag] = useDrag(() => ({
  type: 'CANVAS_BLOCK',
  item: { id, index },
  collect: (monitor) => ({
    isDragging: monitor.isDragging()
  })
}))

let [, drop] = useDrop(() => ({
  accept: 'CANVAS_BLOCK',
  hover: (item) => {
    if (item.index !== index) {
      moveBlock(item.index, index)
      item.index = index
    }
  }
}))

    return (
    <div
        ref={(node) => drag(drop(node))}
        style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab'
        }}
    >
        {children}
    </div>
    )
}

export default SortableBlock