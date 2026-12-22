const accountMessage = document.querySelector("#account-message");
const accountTabs = document.querySelectorAll(".account-tab");
const accountSignedOut = document.querySelector("#account-signed-out");
const accountSignedIn = document.querySelector("#account-signed-in");
const accountUserEmail = document.querySelector("#account-user-email");
const signupForm = document.querySelector("#account-signup-form");
const loginForm = document.querySelector("#account-login-form");
const signupPassword = document.querySelector("#account-signup-password");
const confirmPassword = document.querySelector("#account-confirm-password");
const signoutButton = document.querySelector("#account-signout");

function setAccountMessage(message, state = "") {
  accountMessage.textContent = message;
  accountMessage.dataset.state = state;
}

function setAccountMode(mode) {
  const isSignup = mode === "signup";
  signupForm.hidden = !isSignup;
  loginForm.hidden = isSignup;
  accountTabs.forEach((tab) => {
    const selected = tab.dataset.authMode === mode;
    tab.classList.toggle("selected", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
}

function setFormsDisabled(disabled) {
  [signupForm, loginForm].forEach((form) => {
    form.querySelectorAll("input, button").forEach((control) => {
      control.disabled = disabled;
    });
  });
  signoutButton.disabled = disabled;
}

function validatePasswordConfirmation() {
  const mismatch = confirmPassword.value && confirmPassword.value !== signupPassword.value;
  confirmPassword.setCustomValidity(mismatch ? "Şifreler eşleşmiyor." : "");
}

confirmPassword.addEventListener("input", validatePasswordConfirmation);
signupPassword.addEventListener("input", validatePasswordConfirmation);

accountTabs.forEach((tab) => {
  tab.addEventListener("click", () => setAccountMode(tab.dataset.authMode));
});

async function initializeAccount() {
  const config = window.KIRMIZI_PERDE_AUTH_CONFIG || {};
  const supabaseUrl = config.supabaseUrl?.trim();
  const supabaseAnonKey = config.supabaseAnonKey?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    setFormsDisabled(true);
    setAccountMessage("Üyelik için auth-config.js dosyasına Supabase proje URL'si ve public anon key eklenmeli.", "notice");
    return;
  }

  let supabaseClient;
  try {
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  } catch {
    setFormsDisabled(true);
    setAccountMessage("Üyelik servisine bağlanılamadı. Supabase ayarlarını ve internet bağlantısını kontrol et.", "error");
    return;
  }

  function setBusy(isBusy) {
    [signupForm, loginForm].forEach((form) => {
      form.querySelectorAll("input, button").forEach((control) => {
        control.disabled = isBusy;
      });
    });
    signoutButton.disabled = isBusy;
  }

  function renderSession(session) {
    const email = session?.user?.email;
    const signedIn = Boolean(email);
    accountSignedOut.hidden = signedIn;
    accountSignedIn.hidden = !signedIn;
    document.querySelector("#account-auth-tabs").hidden = signedIn;
    if (signedIn) {
      accountUserEmail.textContent = email;
      setAccountMessage("Giriş yapıldı.", "success");
    } else {
      setAccountMessage("Giriş yapabilir veya yeni hesap oluşturabilirsin.");
    }
  }

  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    validatePasswordConfirmation();
    if (!signupForm.reportValidity()) return;
    setBusy(true);
    setAccountMessage("Hesap oluşturuluyor...");
    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email: document.querySelector("#account-signup-email").value.trim(),
        password: signupPassword.value,
      });
      if (error) throw error;
      setAccountMessage(
        data.session ? "Hesabın oluşturuldu ve giriş yaptın." : "Kayıt alındı. Devam etmek için e-posta adresini doğrula.",
        "success"
      );
      if (data.session) renderSession(data.session);
    } catch (error) {
      setAccountMessage(error.message || "Hesap oluşturulamadı. Bilgilerini kontrol edip tekrar dene.", "error");
    } finally {
      setBusy(false);
    }
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    setBusy(true);
    setAccountMessage("Giriş yapılıyor...");
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: document.querySelector("#account-login-email").value.trim(),
        password: document.querySelector("#account-login-password").value,
      });
      if (error) throw error;
      renderSession(data.session);
    } catch (error) {
      setAccountMessage(error.message || "Giriş yapılamadı. E-posta ve şifreni kontrol et.", "error");
    } finally {
      setBusy(false);
    }
  });

  signoutButton.addEventListener("click", async () => {
    setBusy(true);
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      renderSession(null);
    } catch (error) {
      setAccountMessage(error.message || "Çıkış yapılamadı. Tekrar dene.", "error");
    } finally {
      setBusy(false);
    }
  });

  supabaseClient.auth.onAuthStateChange((_event, session) => renderSession(session));
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    setAccountMessage(error.message || "Oturum bilgisi alınamadı.", "error");
    return;
  }
  renderSession(data.session);
}

setAccountMode("signup");
initializeAccount();