
const Deletealert = ({content,onDelete}) => {
  return (
    <div>
    <p className="text-sm">{content}</p>
    <div className="flex justify-end mt-6">
    <button
    type="button"
    className="add-btn bg-red-400"
    onClick={onDelete}
    >
    Delete
    </button>
    </div>
    </div>
  )
}

export default Deletealert;