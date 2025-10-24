document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const userType = document.getElementById('user-type').value;

            if (username && email && password && userType) {
                alert('Registration successful!');
                // Here you would typically send the data to a server
                registerForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                alert('Login successful!');
                // Here you would typically send the data to a server
                loginForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    if (window.location.pathname.endsWith('profile.html')) {
        const mockUser = {
            username: 'TestUser',
            userType: 'Farmer',
            bio: 'Specializing in organic vegetables and free-range eggs.',
            products: [
                { name: 'Organic Carrots', price: '$2.50/lb' },
                { name: 'Free-Range Eggs', price: '$4.00/dozen' }
            ]
        };

        document.getElementById('profile-username').textContent = mockUser.username;
        document.getElementById('profile-user-type').textContent = mockUser.userType;
        document.getElementById('profile-bio').textContent = mockUser.bio;

        const profileContent = document.querySelector('.profile-content');
        if (mockUser.userType === 'Farmer') {
            const productsList = document.createElement('ul');
            mockUser.products.forEach(product => {
                const listItem = document.createElement('li');
                listItem.textContent = `${product.name} - ${product.price}`;
                productsList.appendChild(listItem);
            });
            profileContent.appendChild(productsList);
        }
    }

    const mockProducts = [
        { name: 'Organic Carrots', price: '$2.50/lb', quantity: '50 lbs', location: 'Farmville, USA', category: 'Vegetables', image: 'https://via.placeholder.com/150' },
        { name: 'Free-Range Eggs', price: '$4.00/dozen', quantity: '20 dozen', location: 'Farmville, USA', category: 'Dairy & Eggs', image: 'https://via.placeholder.com/150' },
        { name: 'Heirloom Tomatoes', price: '$3.00/lb', quantity: '30 lbs', location: 'Green Valley, USA', category: 'Vegetables', image: 'https://via.placeholder.com/150' },
        { name: 'Raw Honey', price: '$8.00/jar', quantity: '15 jars', location: 'Green Valley, USA', category: 'Pantry', image: 'https://via.placeholder.com/150' }
    ];

    if (window.location.pathname.endsWith('products.html')) {
        const productList = document.getElementById('product-list');
        const searchBar = document.getElementById('search-bar');
        const locationFilter = document.getElementById('location-filter');
        const categoryFilter = document.getElementById('category-filter');

        // Populate filters
        const locations = [...new Set(mockProducts.map(p => p.location))];
        locations.forEach(loc => {
            const option = document.createElement('option');
            option.value = loc;
            option.textContent = loc;
            locationFilter.appendChild(option);
        });

        const categories = [...new Set(mockProducts.map(p => p.category))];
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categoryFilter.appendChild(option);
        });

        const displayProducts = (products) => {
            productList.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>${product.price}</p>
                    <p>${product.quantity}</p>
                    <p>${product.location}</p>
                `;
                productList.appendChild(productCard);
            });
        };

        const filterProducts = () => {
            const searchTerm = searchBar.value.toLowerCase();
            const selectedLocation = locationFilter.value;
            const selectedCategory = categoryFilter.value;

            let filtered = mockProducts;

            if (searchTerm) {
                filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
            }
            if (selectedLocation) {
                filtered = filtered.filter(p => p.location === selectedLocation);
            }
            if (selectedCategory) {
                filtered = filtered.filter(p => p.category === selectedCategory);
            }

            displayProducts(filtered);
        };

        displayProducts(mockProducts);

        searchBar.addEventListener('input', filterProducts);
        locationFilter.addEventListener('change', filterProducts);
        categoryFilter.addEventListener('change', filterProducts);

        document.getElementById('add-product-btn').addEventListener('click', () => {
            window.location.href = 'add-product.html';
        });
    }

    if (window.location.pathname.endsWith('add-product.html')) {
        const addProductForm = document.getElementById('add-product-form');
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Product added successfully!');
            addProductForm.reset();
        });
    }

    if (window.location.pathname.endsWith('messaging.html')) {
        const conversations = [
            { id: 1, name: 'Farmer John', messages: [{ sender: 'John', text: 'Hi there! I saw you were interested in my carrots.' }] },
            { id: 2, name: 'Buyer Jane', messages: [{ sender: 'You', text: 'Yes, I am! How much for 10 lbs?' }] }
        ];

        const conversationsList = document.getElementById('conversations');
        const chatHeader = document.getElementById('chat-header');
        const chatMessages = document.getElementById('chat-messages');
        const messageInput = document.getElementById('message-input');
        const sendButton = document.querySelector('#chat-input .btn');

        const displayConversations = () => {
            conversationsList.innerHTML = '';
            conversations.forEach(conv => {
                const listItem = document.createElement('li');
                listItem.textContent = conv.name;
                listItem.style.cursor = 'pointer';
                listItem.addEventListener('click', () => displayMessages(conv));
                conversationsList.appendChild(listItem);
            });
        };

        const displayMessages = (conversation) => {
            chatHeader.innerHTML = `<h3>${conversation.name}</h3>`;
            chatMessages.innerHTML = '';
            conversation.messages.forEach(msg => {
                const messageElement = document.createElement('p');
                messageElement.textContent = `${msg.sender}: ${msg.text}`;
                chatMessages.appendChild(messageElement);
            });
        };

        sendButton.addEventListener('click', () => {
            if (messageInput.value) {
                // In a real app, this would send to a server
                alert(`Message sent: ${messageInput.value}`);
                messageInput.value = '';
            }
        });

        displayConversations();
    }

    if (window.location.pathname.endsWith('reviews.html')) {
        const reviews = [
            { author: 'Buyer Jane', rating: 5, text: 'Great carrots, very fresh!' },
            { author: 'Local Chef', rating: 4, text: 'Good quality eggs, will buy again.' }
        ];

        const reviewsList = document.getElementById('reviews-list');
        const reviewForm = document.getElementById('review-form');

        const displayReviews = () => {
            reviewsList.innerHTML = '';
            reviews.forEach(review => {
                const reviewCard = document.createElement('div');
                reviewCard.className = 'review-card';
                reviewCard.innerHTML = `
                    <h4>${review.author} - ${review.rating} Stars</h4>
                    <p>${review.text}</p>
                `;
                reviewsList.appendChild(reviewCard);
            });
        };

        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Review submitted!');
            reviewForm.reset();
        });

        displayReviews();
    }
});
