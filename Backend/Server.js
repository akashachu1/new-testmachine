import express from 'express';
import cors from 'cors';
const app = express();
const port = 5000;

app.use(cors());

const foodMenu = {
  appetizers: [
    { name: 'Fried Red Snapper Bites', price: '$18', description: 'Deep fried red snapper, served with a house made Cajun remoulade.' },
    { name: 'Corn Ribs', price: '$12', description: 'Grilled corn ribs tossed in a house made sweet chili sauce, lime and topped with cotija cheese.' },
    { name: 'Fire Cracker Salmon', price: '$16', description: 'Broiled Cajun salmon bites - topped with bang bang sauce, red peppers and green chiles.' },
    { name: 'Lamb Chops', price: '$26', description: 'Garlic and rosemary marinated lamb chops topped with our signature ground mustard sauce.' },
    { name: 'Oxtail Pizza', price: '$24', description: 'Smoked oxtail with a sweet chili base, served over mozzarella and provolone mix, topped with peppers and onions.' },
    { name: 'Fried Cauliflower', price: '$10', description: 'Buttermilk battered fried cauliflower, seasoned and tossed in your favorite sauce.' },
    { name: 'Whole Wings', price: '$12', description: '3 Buttermilk battered fried wings seasoned to perfection. Sauce available.' },
    { name: 'Crab Cake', price: '$24', description: 'Jumbo lump crab cake with peppers, onions, celery and house blend seasoning. Served with a Cajun remoulade sauce.' },
    { name: 'Crispy Brussel Sprouts', price: '$8', description: '' },
  ],
  salads: [
    { name: 'House Salad', price: '$6', description: 'Option to add protein' },
    { name: 'Caesar Salad', price: '$8', description: 'Option to add protein' },
  ],
};

const drinksMenu = {
  cocktails: [
    { name: 'Classic Margarita', price: '$14', description: 'Tequila, lime juice, and triple sec.' },
    { name: 'Old Fashioned', price: '$16', description: 'Whiskey, sugar, bitters, and a twist of citrus.' },
    { name: 'Moscow Mule', price: '$15', description: 'Vodka, spicy ginger beer, and lime juice.' },
  ],
  wines: [
    { name: 'Chardonnay', price: '$12', description: 'Glass of our house white wine.' },
    { name: 'Cabernet Sauvignon', price: '$15', description: 'Glass of our house red wine.' },
  ],
};

// API endpoint to get the food menu
app.get('/api/menu/food', (req, res) => {
  res.json(foodMenu);
});

// Endpoint for the drinks menu
app.get('/api/menu/drinks', (req, res) => {
  res.json(drinksMenu);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
export default app;