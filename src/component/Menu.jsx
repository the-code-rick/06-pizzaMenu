import Pizza from './Pizza';

const pizzaData = [
	{
		name: 'Focaccia',
		ingredient:
			'Bread with italian olive oil and rosemary',
		price: `$${6}`,
		photoName: '../public/pizza_img/focaccia.jpg',
		soldOut: false,
	},
	{
		name: 'Pizza Margherita',
		ingredient: 'Tomato and Mozarela',
		price: `$${5}`,
		photoName:
			'../public/pizza_img/margherita.jpg',
		soldOut: false,
	},
	{
		name: 'Pizza Spinaci',
		ingredient:
			'Tomato, Mozarela, spinaci, and ricotta ',
		price: `$${13}`,
		photoName: '../public/pizza_img/spinaci.jpg',
		soldOut: false,
	},
	{
		name: 'Pizza Funghi',
		ingredient:
			'Tomato, mushroom, onion, and mozarela',
		price: `$${12}`,
		photoName: '../public/pizza_img/funghi.jpg',
		soldOut: true,
	},
	{
		name: 'Pizza Salamino',
		ingredient: 'Tomato, peperino, and mozarela',
		price: `$${10}`,
		photoName: '../public/pizza_img/salamino.jpg',
		soldOut: true,
	},
	{
		name: 'Pizza Prosciutto',
		ingredient:
			'Tomato, ham, aragular, burrata chesse and mozarela',
		price: `$${20}`,
		photoName:
			'../public/pizza_img/prosciutto.jpg',
		soldOut: false,
	},
];

export default function Menu() {
	// const pizzas = pizzaData; // my arr are visible
	const pizzas = []; // my arr are empty
	const numPizzas = pizzas.length;
	return (
		<section className='menu'>
			<h3>Our Menu</h3>

			{numPizzas > 0 ? (
				<>
					<p>
						Authentic italian cuisine, 6 creative
						dishes to choose from. All from our
						stone oven, all organic, all delicious
					</p>
					<ul className='pizzas'>
						{pizzas.map((pizza) => (
							<Pizza
								pizzaObj={pizza}
								key={pizza.name}
							/>
						))}
					</ul>
				</>
			) : (
				<p className={'stock'}>
					We're still working on our menu, Please
					come back later.
				</p>
			)}
		</section>
	);
}
