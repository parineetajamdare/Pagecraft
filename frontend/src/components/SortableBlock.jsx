import { useDrag, useDrop } from 'react-dnd'
import { useRef } from 'react'

function SortableBlock({ id, index, moveBlock, onDelete, children }){

let ref = useRef(null)      
let [{ isDragging }, drag] = useDrag(() => ({
  type: 'CANVAS_BLOCK',
  item: { id, index },
  collect: (monitor) => ({
    isDragging: monitor.isDragging()
  })
}),[id, index])


let [, drop] = useDrop(() => ({
  accept: 'CANVAS_BLOCK',
  hover: (item, monitor) => {
    if (!ref.current) {
      return
    }

    let dragIndex = item.index
    let hoverIndex = index

    if (dragIndex === hoverIndex) {
      return
    }

    let hoverBoundingRect = ref.current.getBoundingClientRect()

    let hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2

    let clientOffset = monitor.getClientOffset()

    let hoverClientY = clientOffset.y - hoverBoundingRect.top

    if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
      return
    }

    if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
      return
    }

    moveBlock(dragIndex, hoverIndex)
    item.index = hoverIndex
  }
}),[index, moveBlock])


    return (
    <div
        ref={(node) => {
        ref.current = node
        drag(drop(node))
      }}
        style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab'
        }}
    >
      <button onClick={()=> onDelete(id)}>Delete</button>
        {children}
    </div>
    )
}

export default SortableBlock