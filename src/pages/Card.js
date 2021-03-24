import React, { useContext } from 'react'
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd'
import DragIcon from '../components/shared/icons/DragIcon'
import { TemplateDataContext } from '../shared/context/TemplateDataContext'

// a little function to help us with reordering the result
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list)
  const [removed] = result.splice(startIndex, 1)
  result.splice(endIndex, 0, removed)

  return result
}

export default function Card({handleSectionClick}) {
  const [data, setTemplateData] = useContext(TemplateDataContext)

  const site = data?.filter(sec => sec.name === 'site')
  const footer = data?.filter(sec => sec.name === 'footer')
  const templateData = data?.filter(
    sec => sec.name !== 'site' && sec.name !== 'footer',
  )

  const onDragEnd = result => {
    // dropped outside the list
    if (!result.destination) {
      return
    }

    const newTemplateData = reorder(
      templateData,
      result.source.index,
      result.destination.index,
    )

    setTemplateData([...site, ...newTemplateData, ...footer])
  }

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`w-full cursor-pointer px-3 py-4 rounded ${
                snapshot.isDraggingOver ? 'bg-green-200' : 'bg-gray-200'
              }`}
            >
              {/* TODO enable this when component library is done */}
              {/* <div className="flex justify-center">
              <button
                onClick={() => alert(0)}
                className="px-4 py-1 my-3 text-sm font-semibold text-gray-400 rounded bg-indigo-50 border border-indigo-300 border-dashed"
              >
                + Add Section
              </button>
            </div> */}
              {templateData?.map((sec, index, arr) => (
                <div key={sec.id}>
                  <Draggable draggableId={sec.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        onClick={() => handleSectionClick(sec.id)}
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`w-full font-bold rounded text-lg uppercase select-none text-gray-800 flex justify-between items-center p-6 ${
                          snapshot.isDragging ? 'bg-gray-300' : 'bg-white'
                        }
                     `}
                      >
                        {sec.name}
                        <span {...provided.dragHandleProps} className="p-2">
                          <DragIcon />
                        </span>
                      </div>
                    )}
                  </Draggable>
                  {/* TODO enable this when component library is done */}
                  {/* <div className="flex justify-center">
                    <button
                      onClick={() => alert(index + 1)}
                      className="px-4 py-1 my-3 text-sm font-semibold text-gray-400 rounded bg-indigo-50 border border-indigo-300 border-dashed"
                    >
                      + Add Section
                    </button>
                  </div> */}
                </div>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </>
  )
}
