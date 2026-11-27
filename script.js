/**
 * SP7 Industrial — Interações Front-End
 * Menu mobile, header dinâmico, animações de scroll e formulário integrado ao WhatsApp
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializa ícones Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Ano atual no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Header com sombra ao rolar
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 4. Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = forceClose ? false : menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.hidden = !isOpen;
    };

    menuToggle.addEventListener('click', () => toggleMenu());

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });
  }

  // 5. Animação suave de entrada (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Formulário de Cotação -> Redirecionamento formatado para WhatsApp SP7
  const quoteForm = document.getElementById('quoteForm');
  const feedbackEl = document.getElementById('formFeedback');
  const WHATSAPP_NUMBER = '5549999325450';

  if (quoteForm) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome = quoteForm.nome.value.trim();
      const empresa = quoteForm.empresa.value.trim();
      const telefone = quoteForm.telefone.value.trim();
      const servico = quoteForm.servico.value.trim();
      const descricao = quoteForm.descricao.value.trim();

      if (!nome || !empresa || !telefone || !servico || !descricao) {
        if (feedbackEl) {
          feedbackEl.textContent = 'Por favor, preencha todos os campos obrigatórios para gerar sua cotação.';
          feedbackEl.classList.remove('is-success');
        }
        return;
      }

      const mensagem = [
        'Olá, vim pelo site da *SP7 Industrial* e gostaria de solicitar um orçamento técnico:',
        '',
        `*Nome:* ${nome}`,
        `*Empresa:* ${empresa}`,
        `*Telefone/WhatsApp:* ${telefone}`,
        `*Serviço Desejado:* ${servico}`,
        `*Descrição da Necessidade:* ${descricao}`
      ].join('\n');

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

      if (feedbackEl) {
        feedbackEl.textContent = 'Abrindo o WhatsApp da SP7 Industrial com os dados preenchidos...';
        feedbackEl.classList.add('is-success');
      }

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
