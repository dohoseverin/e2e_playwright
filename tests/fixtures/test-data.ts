export const testUsers = {
  validUser: {
    email: 'testuser@example.com',
    password: 'testpassword123',
    name: 'Test User'
  },
  adminUser: {
    email: 'admin@example.com',
    password: 'adminpassword123',
    name: 'Admin User'
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrongpassword'
  }
};

export const testProducts = {
  product1: {
    name: 'Test Product 1',
    price: 99.99,
    description: 'This is a test product'
  },
  product2: {
    name: 'Test Product 2',
    price: 149.99,
    description: 'Another test product'
  }
};

export const testOrders = {
  order1: {
    items: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 }
    ],
    totalAmount: 349.97
  }
};

export const urls = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  profile: '/profile',
  products: '/products',
  cart: '/cart',
  checkout: '/checkout'
};