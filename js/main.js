document.addEventListener("DOMContentLoaded", () => {
    // Menu mobile toggle V2
    const menuToggle = document.getElementById("menuToggle");
    const menuNav = document.getElementById("menu");
    if (menuToggle && menuNav) {
        menuToggle.addEventListener("click", () => {
            menuNav.classList.toggle("menu-active");
            menuToggle.classList.toggle("toggle-active");
        });
    }

    // Dropdown toggle no mobile V2
    const dropdowns = document.querySelectorAll(".dropdown > a");
    dropdowns.forEach(dropdownLink => {
        dropdownLink.addEventListener("click", (e) => {
            if (window.innerWidth <= 768) {
                const parent = dropdownLink.parentElement;
                // Se o link possui submenu, previne comportamento padrão
                if (parent.querySelector(".dropdown-menu") || parent.querySelector(".mega-dropdown-menu")) {
                    e.preventDefault();
                    parent.classList.toggle("dropdown-active");
                }
            }
        });
    });

    // Máscaras de entrada (Inputs)
    const phoneMask = (value) => {
        if (!value) return "";
        value = value.replace(/\D/g, "");
        value = value.replace(/(\d{2})(\d)/, "($1) $2");
        value = value.replace(/(\d{5})(\d)/, "$1-$2");
        return value.substring(0, 15);
    };

    const cnpjMask = (value) => {
        if (!value) return "";
        value = value.replace(/\D/g, "");
        value = value.replace(/^(\d{2})(\d)/, "$1.$2");
        value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
        value = value.replace(/(\d{4})(\d)/, "$1-$2");
        return value.substring(0, 18);
    };

    // Aplicar máscaras nos inputs V2
    const phoneInputs = document.querySelectorAll('input[type="tel"], #wb_phone, #telefone');
    phoneInputs.forEach(input => {
        input.addEventListener("input", (e) => {
            e.target.value = phoneMask(e.target.value);
        });
    });

    const cnpjInput = document.getElementById("cnpj");
    if (cnpjInput) {
        cnpjInput.addEventListener("input", (e) => {
            e.target.value = cnpjMask(e.target.value);
        });
    }

    // Popup do WhatsApp V2
    window.WhatsButtonPopup = (action) => {
        const wbPopup = document.querySelector(".whatsbutton-popup");
        if (!wbPopup) return;
        if (action === "open") {
            wbPopup.style.display = "flex";
            setTimeout(() => {
                wbPopup.classList.add("wb-popup-active");
            }, 10);
        } else if (action === "close") {
            wbPopup.classList.remove("wb-popup-active");
            setTimeout(() => {
                wbPopup.style.display = "none";
            }, 300);
        }
    };

    // Ações do botão WhatsApp flutuante V2
    const whatsButton = document.getElementById("whatsButton");
    if (whatsButton) {
        whatsButton.addEventListener("click", () => {
            WhatsButtonPopup("open");
        });
    }

    const whatsButtonClose = document.querySelector(".wb-buttonClose");
    if (whatsButtonClose) {
        whatsButtonClose.addEventListener("click", () => {
            WhatsButtonPopup("close");
        });
    }

    const whatsButtonLayer = document.querySelector(".whatsbutton-layer");
    if (whatsButtonLayer) {
        whatsButtonLayer.addEventListener("click", () => {
            WhatsButtonPopup("close");
        });
    }

    // Envio do formulário do WhatsApp V2
    const whatsButtonForm = document.getElementById("whatsButtonForm");
    if (whatsButtonForm) {
        whatsButtonForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nome = document.getElementById("wb_nome").value.trim();
            const phone = document.getElementById("wb_phone").value.trim();
            const label = document.querySelector(".wb-label");

            if (nome === "" || phone.length < 14) {
                if (label) {
                    label.style.borderColor = "#f7b0b0";
                    label.style.background = "#f5c5c5";
                    label.textContent = "Por favor, informe os dados corretamente.";
                }
                return;
            }

            const formContent = document.querySelector(".formMessageContent");
            const successContent = document.querySelector(".messageAlert-success");
            const alertContent = document.getElementById("messageAlertContent");

            if (formContent && successContent) {
                formContent.style.display = "none";
                successContent.style.display = "block";
                if (alertContent) {
                    alertContent.innerHTML = `<p style="margin-bottom:15px;color:var(--white);">Obrigado, <strong>${nome}</strong>!<br>Redirecionando para o WhatsApp...</p>`;
                }
            }

            const pageTitle = document.title || "2P Empilhadeiras V2";
            const textMsg = encodeURIComponent(`Olá! Meu nome é ${nome}, gostaria de mais informações e fazer um orçamento (origem: ${pageTitle} V2).`);
            const phoneClean = "5511950299664";
            const waUrl = `https://api.whatsapp.com/send?phone=${phoneClean}&text=${textMsg}`;

            setTimeout(() => {
                window.open(waUrl, "_blank");
                WhatsButtonPopup("close");
                setTimeout(() => {
                    if (formContent && successContent) {
                        formContent.style.display = "block";
                        successContent.style.display = "none";
                        whatsButtonForm.reset();
                        if (label) {
                            label.style.borderColor = "rgba(255,102,0,0.2)";
                            label.style.background = "rgba(255,102,0,0.1)";
                            label.textContent = "Fale com a gente pelo WhatsApp";
                        }
                    }
                }, 1000);
            }, 1500);
        });
    }

    // Formulário de contato principal V2
    const contatoForm = document.getElementById("contatoForm");
    if (contatoForm) {
        contatoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nomeVal = document.getElementById("nome").value;
            const emailVal = document.getElementById("email").value;
            const cnpjVal = document.getElementById("cnpj").value;
            const telVal = document.getElementById("telefone").value;
            const msgVal = document.getElementById("mensagem").value;
            const selectVal = document.getElementById("como_nos_conheceu").value;

            const successDiv = document.createElement("div");
            successDiv.className = "alert alert-success";
            successDiv.style.cssText = "padding: 20px; background-color: rgba(16, 185, 129, 0.1); color: var(--accent-green); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 8px; margin-top: 20px; font-weight: bold;";
            successDiv.innerHTML = `Obrigado pelo contato, ${nomeVal}! Suas informações de orçamento foram processadas com sucesso. Entraremos em contato em breve.`;
            
            contatoForm.parentNode.appendChild(successDiv);
            contatoForm.reset();

            const subject = encodeURIComponent("Solicitação de Orçamento V2 - 2P Empilhadeiras");
            const body = encodeURIComponent(`Nome: ${nomeVal}\nE-mail: ${emailVal}\nCNPJ: ${cnpjVal}\nTelefone: ${telVal}\nComo conheceu: ${selectVal}\n\nMensagem:\n${msgVal}`);
            const mailtoUrl = `mailto:evandro@2pempilhadeiras.com.br?subject=${subject}&body=${body}`;
            
            setTimeout(() => {
                window.location.href = mailtoUrl;
                setTimeout(() => successDiv.remove(), 8000);
            }, 2000);
        });
    }
});

// UX Back no WhatsApp V2
window.WhatsButtonBack = () => {
    const formContent = document.querySelector(".formMessageContent");
    const successContent = document.querySelector(".messageAlert-success");
    if (formContent && successContent) {
        formContent.style.display = "block";
        successContent.style.display = "none";
    }
};
