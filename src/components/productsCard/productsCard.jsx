import "./productsCard.css"
function ProductsCard(props) {

 
    return (
        <>
            <div className={`card ${props.price > 3000 ? "red" : "green"}`}
                style={{ backgroundColor: "#2b2b2b", color: "lightgray" }}>
                <img src="vite.svg" alt="" />
                <h2>{props.title}</h2>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus, soluta? Repudiandae molestias dignissimos doloribus vitae nihil sed architecto tenetur eaque laborum ullam. Voluptates, nihil? Accusantium quos laboriosam non porro voluptatum?
                    Soluta temporibus harum id excepturi impedit. Incidunt inventore pariatur quasi amet saepe nam illo explicabo fuga totam consectetur suscipit officia esse alias et, aperiam, temporibus, nulla sunt cupiditate atque aliquid.</p>
                <span>price: {props.price}$</span>
                <br />
                {props.isDiscounted && <span className="badge">20% off</span>}
                <br />
                <button>click here</button>
            </div>
        </>
    )
}


export default ProductsCard;