import React, { useEffect, useRef, useState } from 'react'
import './TodoEditor.css'
import { useTodoStore } from '../context/todo/TodoContext'

const TodoEditor = () => {
  const { createTodo } = useTodoStore()
  const [content, setContent] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const onSubmit = () => {
    createTodo(content)
    setContent('')
    inputRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.keyCode == 13) {
      onSubmit()
    }
  }

  return (
    <div className='Editor'>
      <input
        type="text"
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={(e) => setContent(e.target.value)}
        placeholder='분실한 물건을 입력하세요'
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default TodoEditor
