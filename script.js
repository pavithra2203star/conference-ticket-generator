const formSection        = document.getElementById('formSection');
const uploadZone         = document.getElementById('uploadZone');
const avatarInput        = document.getElementById('avatarInput');
const uploadDefault      = document.getElementById('uploadDefault');
const uploadPreviewState = document.getElementById('uploadPreviewState');
const uploadPreviewImg   = document.getElementById('uploadPreview');
const uploadError        = document.getElementById('uploadError');
const fullNameInput      = document.getElementById('fullName');
const emailInput         = document.getElementById('email');
const githubInput        = document.getElementById('github');
const nameError          = document.getElementById('nameError');
const emailError         = document.getElementById('emailError');
const githubError        = document.getElementById('githubError');
const generateBtn        = document.getElementById('generateBtn');
const ticketSection      = document.getElementById('ticketSection');
const ticketFirstName    = document.getElementById('ticketFirstName');
const successEmail       = document.getElementById('successEmail');
const ticketAvatarSlot   = document.getElementById('ticketAvatarSlot');
const ticketName         = document.getElementById('ticketName');
const ticketGithub       = document.getElementById('ticketGithub');
const ticketNumber       = document.getElementById('ticketNumber');
const resetBtn           = document.getElementById('resetBtn');

let avatarDataUrl = null;

// ── Avatar upload ───────────────────────────────
avatarInput.addEventListener('change', function(e) {
  if (e.target.files[0]) processFile(e.target.files[0]);
});

uploadZone.addEventListener('dragover', function(e) {
  e.preventDefault();
  uploadZone.classList.add('drag-over');
});

uploadZone.addEventListener('dragleave', function() {
  uploadZone.classList.remove('drag-over');
});

uploadZone.addEventListener('drop', function(e) {
  e.preventDefault();
  uploadZone.classList.remove('drag-over');
  if (e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
});

function processFile(file) {
  uploadError.textContent = '';

  if (!file.type.startsWith('image/')) {
    uploadError.textContent = '⚠ Please upload an image file.';
    return;
  }
  if (file.size > 500 * 1024) {
    uploadError.textContent = '⚠ File too large. Max size is 500KB.';
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    avatarDataUrl = e.target.result;
    uploadPreviewImg.src = avatarDataUrl;
    uploadDefault.style.display      = 'none';
    uploadPreviewState.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

// ── Validation ──────────────────────────────────
function validateForm() {
  let valid = true;

  if (!fullNameInput.value.trim()) {
    nameError.textContent = '⚠ Please enter your full name.';
    fullNameInput.classList.add('invalid');
    valid = false;
  } else {
    nameError.textContent = '';
    fullNameInput.classList.remove('invalid');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = '⚠ Please enter a valid email address.';
    emailInput.classList.add('invalid');
    valid = false;
  } else {
    emailError.textContent = '';
    emailInput.classList.remove('invalid');
  }

  if (!githubInput.value.trim()) {
    githubError.textContent = '⚠ Please enter your GitHub username.';
    githubInput.classList.add('invalid');
    valid = false;
  } else {
    githubError.textContent = '';
    githubInput.classList.remove('invalid');
  }

  return valid;
}

// Clear errors while typing
fullNameInput.addEventListener('input', function() {
  nameError.textContent = '';
  fullNameInput.classList.remove('invalid');
});
emailInput.addEventListener('input', function() {
  emailError.textContent = '';
  emailInput.classList.remove('invalid');
});
githubInput.addEventListener('input', function() {
  githubError.textContent = '';
  githubInput.classList.remove('invalid');
});

// ── Generate ticket ─────────────────────────────
generateBtn.addEventListener('click', function() {
  if (!validateForm()) return;

  const name   = fullNameInput.value.trim();
  const email  = emailInput.value.trim();
  let   github = githubInput.value.trim();
  if (!github.startsWith('@')) github = '@' + github;

  // Fill ticket
  ticketFirstName.textContent = name.split(' ')[0];
  successEmail.textContent    = email;
  ticketName.textContent      = name;
  ticketGithub.textContent    = github;
  ticketNumber.textContent    = '#' + String(Math.floor(Math.random() * 99999) + 1).padStart(5, '0');

  // Avatar or initials fallback
  if (avatarDataUrl) {
    ticketAvatarSlot.innerHTML = '<img class="ticket-avatar-img" src="' + avatarDataUrl + '" alt="avatar" />';
  } else {
    const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    ticketAvatarSlot.innerHTML = '<div class="ticket-avatar-fallback">' + initials + '</div>';
  }

  // Swap views
  formSection.style.display = 'none';
  ticketSection.style.display = 'flex';
  ticketSection.classList.add('visible');
});

// ── Reset ───────────────────────────────────────
resetBtn.addEventListener('click', function() {
  fullNameInput.value = '';
  emailInput.value    = '';
  githubInput.value   = '';
  nameError.textContent = emailError.textContent = githubError.textContent = '';
  fullNameInput.classList.remove('invalid');
  emailInput.classList.remove('invalid');
  githubInput.classList.remove('invalid');
  avatarDataUrl = null;
  avatarInput.value = '';
  uploadDefault.style.display = 'block';
  uploadPreviewState.style.display = 'none';
  uploadPreviewImg.src = '';
  uploadError.textContent = '';

  ticketSection.style.display = 'none';
  ticketSection.classList.remove('visible');
  formSection.style.display = 'flex';
  fullNameInput.focus();
});