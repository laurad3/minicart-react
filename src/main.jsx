import { createRoot } from 'react-dom/client';
import './scss/main.scss';
import App from './App';

const items = [
	{
		id: 0,
		imageUrl: 'bag',
		name: 'Bag - Cream',
		qty: 1,
		price: 500.00,
		trash: false,
	},
	{
		id: 1,
		imageUrl: 'coat',
		name: 'Coat - Blue',
		qty: 2,
		price: 1500.00,
		trash: false,
	},
	{
		id: 2,
		imageUrl: 'bag',
		name: 'Bag - Cream',
		qty: 2,
		price: 500.00,
		trash: false,
	}
];

createRoot(document.getElementById('root')).render(<App items={items} />);
