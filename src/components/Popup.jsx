function Popup({title, closeModal} ){


    return(
        <>
        <span>{title}</span>
        <div className="popup__btns">
        <button>Confirm</button>
        <button onClick={closeModal}>Cancel</button>
        </div>
        </>
    )
}

export default Popup