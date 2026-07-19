import React, { useState } from 'react'

const FlashcardList = () => {
  const [flashcards, setFlashcards] = useState([])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Flashcards</h2>
        <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
          + Create Flashcard
        </button>
      </div>

      {flashcards.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-lg">
          <p className="text-slate-600">No flashcards yet. Create one to start studying.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flashcards.map((card) => (
            <div key={card.id} className="p-4 border rounded-lg hover:shadow-md cursor-pointer">
              <p className="font-semibold">{card.question}</p>
              <p className="text-sm text-slate-600 mt-2">{card.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FlashcardList
