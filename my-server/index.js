const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const bodyParser = require('body-parser');
const morgan     = require('morgan');

const app  = express();
const port = 3000;

// ── Middleware ──────────────────────────────────────────
app.use(morgan('combined'));
app.use(cors());
app.use(bodyParser.json());

// ── Connect MongoDB ─────────────────────────────────────
mongoose.connect('mongodb://127.0.0.1:27017/PandaStore')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB error:', err));

// ── Models ──────────────────────────────────────────────
const Product  = require('./models/Product');
const Category = require('./models/Category');
const Employee = require('./models/Employee');
const Customer = require('./models/Customer');
const Order    = require('./models/Order');
const OrderDetail = require('./models/OrderDetail');

// ════════════════════════════════════════════════════════
//  PRODUCTS API  (Q2-Q5: POST / GET / PUT / DELETE)
// ════════════════════════════════════════════════════════

// Q3 – GET all products
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Q3 – GET one product by ProductId
app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ ProductId: req.params.id });
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Q2 – POST create product
app.post('/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: 'Product created!', data: product });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Q4 – PUT update product
app.put('/products/:id', async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { ProductId: req.params.id }, req.body, { new: true }
    );
    res.json({ message: 'Product updated!', data: updated });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Q5 – DELETE product
app.delete('/products/:id', async (req, res) => {
  try {
    await Product.findOneAndDelete({ ProductId: req.params.id });
    res.json({ message: 'Product deleted!' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ════════════════════════════════════════════════════════
//  CUSTOMERS API
// ════════════════════════════════════════════════════════
app.get('/customers', async (req, res) => {
  const list = await Customer.find(); res.json(list);
});
app.get('/customers/:id', async (req, res) => {
  const c = await Customer.findOne({ CustomerId: req.params.id }); res.json(c);
});
app.post('/customers', async (req, res) => {
  const c = new Customer(req.body); await c.save(); res.json(c);
});
app.put('/customers/:id', async (req, res) => {
  const c = await Customer.findOneAndUpdate({ CustomerId: req.params.id }, req.body, { new: true });
  res.json(c);
});
app.delete('/customers/:id', async (req, res) => {
  await Customer.findOneAndDelete({ CustomerId: req.params.id });
  res.json({ message: 'Deleted' });
});

// ════════════════════════════════════════════════════════
//  LOGIN API (dùng cho Q13)
// ════════════════════════════════════════════════════════
app.post('/login', async (req, res) => {
  const { Email, Password } = req.body;
  // Tìm trong Customer trước
  let user = await Customer.findOne({ Email, Password });
  if (user) return res.json({ success: true, role: 'customer', data: user });
  // Tìm trong Employee
  let emp = await Employee.findOne({ Email, Password });
  if (emp) return res.json({ success: true, role: 'employee', data: emp });
  res.json({ success: false, message: 'Wrong email or password' });
});

// ════════════════════════════════════════════════════════
//  ORDERS API (dùng cho Q11 – Revenue statistics)
// ════════════════════════════════════════════════════════
app.get('/orders', async (req, res) => {
  const orders = await Order.find(); res.json(orders);
});
app.post('/orders', async (req, res) => {
  const o = new Order(req.body); await o.save(); res.json(o);
});
app.put('/orders/:id', async (req, res) => {
  const o = await Order.findOneAndUpdate({ OrderId: req.params.id }, req.body, { new: true });
  res.json(o);
});

// Revenue by year (Q11)
app.get('/revenue/:year', async (req, res) => {
  try {
    const year = req.params.year;
    const orders = await Order.find({
      Status: 'paid',
      OrderDate: { $regex: `^${year}` }
    });
    const total = orders.reduce((sum, o) => sum + o.Total, 0);
    res.json({ year, totalRevenue: total, orderCount: orders.length, orders });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ════════════════════════════════════════════════════════
//  VIP CUSTOMERS (Q12) – Top N customers by TotalPurchase
// ════════════════════════════════════════════════════════
app.get('/vip-customers/:n', async (req, res) => {
  try {
    const n = parseInt(req.params.n);
    const vips = await Customer.find().sort({ TotalPurchase: -1 }).limit(n);
    res.json(vips);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Start server ─────────────────────────────────────────
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));