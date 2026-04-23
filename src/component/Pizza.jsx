const Pizza = ({ pizzaObj }) => {
	// if (pizzaObj.soldOut) return null;
	return (
		<li
			className={`pizza ${
				pizzaObj.soldOut ? 'sold-out' : ''
			}`}>
			<img
				src={pizzaObj.photoName}
				alt={pizzaObj.name}
			/>
			<div>
				<h2>{pizzaObj.name}</h2>
				<p>{pizzaObj.ingredient}</p>
				<span>
					{pizzaObj.soldOut
						? 'SOLD OUT'
						: pizzaObj.price}
				</span>
			</div>
		</li>
	);
};

export default Pizza;
