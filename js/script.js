document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const rejectBtn = document.getElementById('reject-cookies');
    const manageBtn = document.getElementById('manage-preferences');

    const header = document.getElementById('navbar');
    const zapatillas = document.getElementById('zapatillas');
    const navLinks = document.getElementById('nav-links');

    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.product-card');

    const modal = document.getElementById('product-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBuyBtn = document.getElementById('modal-buy-btn');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');

    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalFeaturesList = document.getElementById('modal-features-list');
    const modalBenefitsText = document.getElementById('modal-benefits-text');

    const cartCounterEl = document.getElementById('cart-counter');
    const contactForm = document.getElementById('contactForm');

    let currentOpenProductId = null;
    const cart = {};
    let totalItems = 0;

    const productsDB = {
        1: {
            title: "NaturWalk Urban",
            category: "Mujer",
            type: "Barefoot",
            price: "89.99 €",
            image: "fotos/Zapatilla minimalista femenina Saguaro.png",
            modalImage: "fotos/Zapatilla minimalista femenina Saguaro.png",
            desc: "Zapatilla barefoot femenina para el día a día urbano. Ligera, flexible y transpirable, diseñada para caminar con naturalidad sin renunciar a una estética limpia y actual.",
            features: [
                "Suela flexible de perfil bajo",
                "Puntera amplia para libertad de movimiento",
                "Tejido transpirable",
                "Ligereza ideal para uso diario"
            ],
            benefits: "Favorece una pisada más natural, mejora la comodidad durante largas caminatas y combina con looks urbanos minimalistas."
        },
        2: {
            title: "AeroStep Elegance",
            category: "Mujer",
            type: "Tacones Ortopédicos",
            price: "119.50 €",
            image: "fotos/tacones-ortopedicos.webp",
            modalImage: "fotos/tacones-ortopedicos1.webp",
            desc: "Tacón ergonómico que equilibra elegancia y comodidad. Pensado para ofrecer mejor estabilidad y soporte que un tacón convencional.",
            features: [
                "Base estable",
                "Diseño estilizado con mejor reparto de carga",
                "Mayor sujeción en el empeine",
                "Uso cómodo para jornadas más largas"
            ],
            benefits: "Permite mantener una imagen sofisticada reduciendo la fatiga en comparación con modelos tradicionales."
        },
        3: {
            title: "Metro Classic W",
            category: "Mujer",
            type: "Clásica",
            price: "75.00 €",
            image: "fotos/clasica-mujer.webp",
            modalImage: "fotos/clasica-mujer1.webp",
            desc: "Sneaker femenina de inspiración urbana con una paleta fresca y un enfoque cómodo para uso diario.",
            features: [
                "Diseño moderno y versátil",
                "Suela con buen agarre",
                "Upper ligero",
                "Estética casual premium"
            ],
            benefits: "Una opción muy combinable para ciudad, con personalidad visual y confort para todo el día."
        },
        4: {
            title: "Urban Primal M",
            category: "Hombre",
            type: "Barefoot",
            price: "95.00 €",
            image: "fotos/barefood-hombre.webp",
            modalImage: "fotos/barefood-hombre1.webp",
            desc: "Modelo barefoot masculino con estética robusta y funcional. Ideal para quienes quieren una sensación más natural al caminar.",
            features: [
                "Suela flexible",
                "Diseño de caña media con mayor protección",
                "Upper técnico transpirable",
                "Gran movilidad del pie"
            ],
            benefits: "Aporta libertad de movimiento, sensación de control al caminar y un look outdoor-urbano muy marcado."
        },
        5: {
            title: "Street Vibe M",
            category: "Hombre",
            type: "Clásica",
            price: "85.00 €",
            image: "fotos/hombre-clasica.webp",
            modalImage: "fotos/hombre-clasica1.webp",
            desc: "Sneaker clásica masculina con fuerte personalidad cromática y silueta retro actualizada.",
            features: [
                "Diseño urbano llamativo",
                "Paneles combinados en varios materiales",
                "Suela ligera",
                "Gran presencia visual"
            ],
            benefits: "Perfecta para quienes quieren comodidad diaria con un diseño más expresivo y streetwear."
        },
        6: {
            title: "Tiny Explorer Base",
            category: "Niños",
            type: "Barefoot",
            price: "55.00 €",
            image: "fotos/barefood-niños.webp",
            modalImage: "fotos/barefood-niños1.webp",
            desc: "Calzado infantil barefoot orientado al movimiento natural del pie y a la comodidad diaria de los más pequeños.",
            features: [
                "Horma cómoda",
                "Flexibilidad elevada",
                "Diseño ligero",
                "Buena ventilación"
            ],
            benefits: "Favorece una pisada más libre y cómoda, ideal para acompañar el crecimiento y el juego diario."
        },
        7: {
            title: "Recess Pro Kids",
            category: "Niños",
            type: "Clásica",
            price: "48.00 €",
            image: "fotos/clasica-niños.avif",
            modalImage: "fotos/clasica-niños.avif",
            desc: "Zapatilla infantil clásica, resistente y fácil de combinar para colegio, ocio y uso diario.",
            features: [
                "Diseño divertido",
                "Buena estabilidad",
                "Uso cómodo diario",
                "Estética casual"
            ],
            benefits: "Una opción práctica para acompañar el ritmo diario de los peques sin complicaciones."
        }
    };

    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let icon = 'ℹ️';
        if (type === 'success') icon = '✅';
        if (type === 'error') icon = '❌';

        toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    function updateCartUI() {
        if (!cartCounterEl) return;

        cartCounterEl.textContent = totalItems;
        cartCounterEl.style.transform = 'scale(1.3)';

        setTimeout(() => {
            cartCounterEl.style.transform = 'scale(1)';
        }, 200);
    }

    function filterProducts(filterValue) {
        cards.forEach((card) => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                card.classList.add('show');
            } else {
                card.classList.remove('show');
            }
        });
    }

    function fillModal(id) {
        const data = productsDB[id];
        if (!data || !modal) return;

        currentOpenProductId = id;

        if (modalCategory) modalCategory.textContent = `${data.type} // ${data.category}`;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalPrice) modalPrice.textContent = data.price;
        if (modalDesc) modalDesc.textContent = data.desc;

        if (modalImg) {
            modalImg.src = data.modalImage || data.image;
            modalImg.alt = data.title;
        }

        if (modalFeaturesList) {
            modalFeaturesList.innerHTML = '';
            data.features.forEach((feature) => {
                const li = document.createElement('li');
                li.textContent = feature;
                modalFeaturesList.appendChild(li);
            });
        }

        if (modalBenefitsText) {
            modalBenefitsText.textContent = data.benefits;
        }

        if (cart[id]) {
            modalBuyBtn?.classList.add('hidden');
            modalCancelBtn?.classList.remove('hidden');
        } else {
            modalBuyBtn?.classList.remove('hidden');
            modalCancelBtn?.classList.add('hidden');
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;

        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        currentOpenProductId = null;
    }

    function closeBanner(choice) {
        if (!banner) return;

        localStorage.setItem('cookieConsent', choice);
        banner.style.display = 'none';
        document.body.classList.remove('has-cookie-banner');
    }

    if (banner) {
        const savedChoice = localStorage.getItem('cookieConsent');

        if (savedChoice==null) {
            banner.style.display = 'none';
            document.body.classList.remove('has-cookie-banner');
        } else {
            document.body.classList.add('has-cookie-banner');
        }

        acceptBtn?.addEventListener('click', () => closeBanner('accepted'));
        rejectBtn?.addEventListener('click', () => closeBanner('rejected'));
        manageBtn?.addEventListener('click', () => {
            showToast('Aquí puedes gestionar las preferencias.', 'info');
        });
    }

    window.addEventListener('scroll', () => {
        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (zapatillas && navLinks) {
        zapatillas.addEventListener('click', () => {
            const isActive = zapatillas.classList.toggle('active');
            navLinks.classList.toggle('active');
            zapatillas.setAttribute('aria-expanded', String(isActive));
        });
    }

    document.querySelectorAll('.nav-item').forEach((link) => {
        link.addEventListener('click', () => {
            zapatillas?.classList.remove('active');
            navLinks?.classList.remove('active');
            zapatillas?.setAttribute('aria-expanded', 'false');

            const targetFilter = link.getAttribute('data-jump');

            if (targetFilter) {
                filterBtns.forEach((btn) => btn.classList.remove('active'));
                const relatedBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
                relatedBtn?.classList.add('active');
                filterProducts(targetFilter);
            }
        });
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter') || 'all';
            filterProducts(filterValue);
        });
    });

    filterProducts('all');

    document.querySelectorAll('.open-modal-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            if (id) fillModal(id);
        });
    });

    document.querySelectorAll('.product-card').forEach((card) => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.open-modal-btn')) return;

            const id = card.getAttribute('data-id');
            if (id) fillModal(id);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const id = card.getAttribute('data-id');
                if (id) fillModal(id);
            }
        });
    });

    modalClose?.addEventListener('click', closeModal);

    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.classList.contains('active')) {
            closeModal();
        }
    });

    modalBuyBtn?.addEventListener('click', () => {
        if (!currentOpenProductId) return;

        if (!cart[currentOpenProductId]) {
            cart[currentOpenProductId] = 1;
            totalItems += 1;
            updateCartUI();

            modalBuyBtn.classList.add('hidden');
            modalCancelBtn?.classList.remove('hidden');

            showToast('Producto añadido al carrito', 'success');
        }
    });

    modalCancelBtn?.addEventListener('click', () => {
        if (!currentOpenProductId) return;

        if (cart[currentOpenProductId]) {
            delete cart[currentOpenProductId];
            totalItems -= 1;
            updateCartUI();

            modalBuyBtn?.classList.remove('hidden');
            modalCancelBtn.classList.add('hidden');

            showToast('Compra cancelada correctamente', 'info');
        }
    });

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        document.querySelectorAll('.form-group').forEach((group) => {
            group.classList.remove('error');
        });

        if (name && name.value.trim().length < 2) {
            name.parentElement?.classList.add('error');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email.value.trim())) {
            email.parentElement?.classList.add('error');
            isValid = false;
        }

        if (subject && subject.value === '') {
            subject.parentElement?.classList.add('error');
            isValid = false;
        }

        if (message && message.value.trim().length < 10) {
            message.parentElement?.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn ? btn.textContent : 'Enviar Mensaje';

            if (btn) {
                btn.textContent = 'Enviando...';
                btn.style.opacity = '0.7';
                btn.disabled = true;
            }

            setTimeout(() => {
                showToast('Mensaje enviado. Te contactaremos pronto.', 'success');
                contactForm.reset();

                if (btn) {
                    btn.textContent = originalText;
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }
            }, 1500);
        }
    });
});
// ===== NEWSLETTER FOOTER =====

const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = newsletterEmail.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            showToast("Introduce tu email", "error");
            return;
        }

        if (!emailRegex.test(email)) {
            showToast("Email no válido", "error");
            return;
        }

        // Simulación envío
        showToast("¡Suscripción exitosa! 🎉", "success");

        newsletterEmail.value = "";
    });
}


// ===== TOAST =====

function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");

    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}
