import "./contactCard.css"
const ContactCard = ({ imgSrc, name, gender, age, isFavorite }) => {
    return (
        <div className="contactCard">
            <img src={imgSrc} alt="" />
            <h3>name: {name}</h3>
            <h5>gender: {gender}</h5>
            <span>age: {age}</span>
            {isFavorite && <span>star icon</span>}
        </div>
    )
}

export default ContactCard;