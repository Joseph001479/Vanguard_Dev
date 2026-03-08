// AGUARDAR CARREGAMENTO COMPLETO DO DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ELEMENTOS
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');
    
    let lastScroll = 0;
    let ticking = false;
    let isMenuOpen = false;

    // FUNÇÃO PARA ATUALIZAR HEADER
    function updateHeader() {
        const currentScroll = window.pageYOffset;
        
        // PROGRESS BAR
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
        
        // SCROLLED CLASS
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // HIDE/SHOW HEADER (apenas se o menu não estiver aberto)
        if (!isMenuOpen) {
            if (currentScroll > lastScroll && currentScroll > 200) {
                header.classList.add('hide');
            } else {
                header.classList.remove('hide');
            }
        }
        
        lastScroll = currentScroll;
        ticking = false;
    }

    // SCROLL LISTENER OTIMIZADO
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });

    // ATUALIZAR LINK ATIVO
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    window.addEventListener('load', updateActiveLink);

    // MENU MOBILE
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            isMenuOpen = navMenu.classList.contains('active');
            document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        });
    }

    // FECHAR MENU AO CLICAR EM LINK
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            isMenuOpen = false;
        });
    });

    // FECHAR MENU AO CLICAR FORA
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            isMenuOpen = false;
        }
    });

    // ============================================
    // FORMULÁRIO DE CONTATO - VERSÃO COMPLETA
    // ============================================
    if (contactForm) {
        // Formatar WhatsApp enquanto digita
        const whatsappInput = document.querySelector('input[placeholder="Seu WhatsApp"]');
        if (whatsappInput) {
            whatsappInput.setAttribute('id', 'whatsapp-input');
            whatsappInput.setAttribute('maxlength', '15');
            
            whatsappInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 0) {
                    if (value.length <= 2) {
                        value = `(${value}`;
                    } else if (value.length <= 7) {
                        value = `(${value.substring(0,2)}) ${value.substring(2)}`;
                    } else {
                        value = `(${value.substring(0,2)}) ${value.substring(2,7)}-${value.substring(7,11)}`;
                    }
                    e.target.value = value;
                }
            });
        }
        
        // Adicionar IDs aos campos para facilitar a captura
        const nomeInput = document.querySelector('input[placeholder="Seu nome"]');
        const emailInput = document.querySelector('input[placeholder="Seu e-mail"]');
        const tipoNegocioSelect = document.querySelector('select');
        const projetoTextarea = document.querySelector('textarea');
        
        if (nomeInput) nomeInput.setAttribute('id', 'nome-input');
        if (emailInput) emailInput.setAttribute('id', 'email-input');
        if (tipoNegocioSelect) tipoNegocioSelect.setAttribute('id', 'tipo-negocio-select');
        if (projetoTextarea) projetoTextarea.setAttribute('id', 'projeto-textarea');
        
        // Evento de submit do formulário
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Capturar valores
            const nome = document.getElementById('nome-input')?.value.trim() || '';
            const email = document.getElementById('email-input')?.value.trim() || '';
            const whatsapp = document.getElementById('whatsapp-input')?.value.trim() || '';
            const tipoNegocio = document.getElementById('tipo-negocio-select')?.value || '';
            const projeto = document.getElementById('projeto-textarea')?.value.trim() || '';
            
            // Validações
            if (!nome) {
                alert('Por favor, preencha seu nome.');
                document.getElementById('nome-input')?.focus();
                return;
            }
            
            if (!email) {
                alert('Por favor, preencha seu e-mail.');
                document.getElementById('email-input')?.focus();
                return;
            }
            
            // Validar formato do email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, insira um e-mail válido.');
                document.getElementById('email-input')?.focus();
                return;
            }
            
            if (!whatsapp) {
                alert('Por favor, preencha seu WhatsApp.');
                document.getElementById('whatsapp-input')?.focus();
                return;
            }
            
            // Validar WhatsApp (mínimo 14 caracteres com formatação)
            const whatsappDigits = whatsapp.replace(/\D/g, '');
            if (whatsappDigits.length < 10 || whatsappDigits.length > 11) {
                alert('Por favor, insira um número de WhatsApp válido (DDD + número).');
                document.getElementById('whatsapp-input')?.focus();
                return;
            }
            
            if (!tipoNegocio) {
                alert('Por favor, selecione o tipo de negócio.');
                document.getElementById('tipo-negocio-select')?.focus();
                return;
            }
            
            if (!projeto) {
                alert('Por favor, conte um pouco sobre seu projeto.');
                document.getElementById('projeto-textarea')?.focus();
                return;
            }
            
            // Desabilitar botão durante envio
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;
            
            // Opção 1: Enviar para WhatsApp (MAIS SIMPLES)
            setTimeout(() => {
                try {
                    // Formatar mensagem para WhatsApp
                    const mensagem = `*NOVA CONSULTORIA SOLICITADA*%0A%0A` +
                        `*Nome:* ${nome}%0A` +
                        `*E-mail:* ${email}%0A` +
                        `*WhatsApp:* ${whatsapp}%0A` +
                        `*Tipo de Negócio:* ${tipoNegocio}%0A` +
                        `*Projeto:* ${projeto}%0A` +
                        `*Data:* ${new Date().toLocaleString('pt-BR')}`;
                    
                    // Número do WhatsApp (extraído do footer)
                    const whatsappNumber = '5583996924986'; // (83) 9 9692-4986 formatado
                    
                    // Abrir WhatsApp com a mensagem
                    window.open(`https://wa.me/${whatsappNumber}?text=${mensagem}`, '_blank');
                    
                    // Mostrar mensagem de sucesso
                    alert('✓ Formulário enviado com sucesso!\n\nVocê será redirecionado para o WhatsApp para finalizar o contato.');
                    
                    // Limpar formulário
                    contactForm.reset();
                    
                } catch (error) {
                    console.error('Erro ao enviar:', error);
                    alert('❌ Ocorreu um erro ao enviar. Tente novamente ou entre em contato direto pelo WhatsApp (83) 9 9692-4986');
                } finally {
                    // Restaurar botão
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }
            }, 500); // Pequeno delay para dar feedback visual
            
            /* Opção 2: Enviar por Email (FormSubmit) - Descomente se preferir
            fetch('https://formsubmit.co/ajax/jsdev.program@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    nome: nome,
                    email: email,
                    whatsapp: whatsapp,
                    tipo_negocio: tipoNegocio,
                    projeto: projeto,
                    _subject: 'Nova Consultoria - Vanguard DEV',
                    _template: 'table'
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('✓ Formulário enviado com sucesso! Entraremos em contato em breve.');
                    contactForm.reset();
                } else {
                    throw new Error('Erro no envio');
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                alert('❌ Ocorreu um erro ao enviar. Tente novamente.');
            })
            .finally(() => {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            });
            */
        });
    }

    // ANIMAÇÃO DE ENTRADA
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .solution-card, .portfolio-card, .contact-info-item, .contact-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // EFEITO DE PARALLAX SUAVE (apenas em desktop)
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && window.innerWidth > 992) {
        document.addEventListener('mousemove', function(e) {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;
            heroImage.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
        });
    }

    // CLIQUE NAS IMAGENS DO PORTFÓLIO
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    portfolioCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.portfolio-title').textContent;
            console.log(`Abrindo detalhes do projeto: ${title}`);
            // Aqui você pode abrir um modal ou redirecionar para a página do projeto
        });
    });

    // DEBOUNCE PARA RESIZE
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // FECHA O MENU SE A TELA FICAR GRANDE
            if (window.innerWidth > 992 && isMenuOpen) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
                isMenuOpen = false;
            }
        }, 250);
    });

    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});