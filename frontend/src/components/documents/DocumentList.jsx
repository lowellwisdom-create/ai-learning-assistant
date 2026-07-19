import React, { useState } from 'react'

const DocumentList = () => {
  const [documents, setDocuments] = useState([])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Documents</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          + Upload Document
        </button>
      </div>

      {documents.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-lg">
          <p className="text-slate-600">No documents yet. Upload one to get started.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div key={doc.id} className="p-4 border rounded-lg hover:bg-slate-50">
              <h3 className="font-semibold">{doc.title}</h3>
              <p className="text-sm text-slate-600">{doc.uploadedAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentList
