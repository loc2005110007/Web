const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Dữ liệu mẫu
const products = [
  { id: 1, name: 'Áo thun', price: 200000, image: '/images/ao-thun.jpg' },
  { id: 2, name: 'Quần jean', price: 350000, image: '/images/quan-jean.jpg' }
];

let cart = [];

// Trang chủ
app.get('/', (req, res) => {
  res.render('index', { products });
});

// Trang chi tiết sản phẩm
app.get('/product/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  res.render('product', { product });
});

// Thêm vào giỏ hàng
app.post('/add-to-cart', (req, res) => {
  const id = parseInt(req.body.id);
  const product = products.find(p => p.id === id);
  cart.push(product);
  res.redirect('/cart');
});

// Xem giỏ hàng
app.get('/cart', (req, res) => {
  res.render('cart', { cart });
});

// Chạy server
app.listen(3000, () => {
  console.log('Server đang chạy tại http://localhost:3000');
});