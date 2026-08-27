// Header Component for Student Portal matching Teacher Portal Dark Navy theme

export function createHeader(profile, activeMainTab) {
  return `
    <header>
      <!-- Top Institutional Dark Navy Navbar -->
      <div class="top-nav">
        <div class="university-brand">
          <div class="brand-logo">E+</div>
          <div class="university-name">${profile.university}</div>
        </div>

        <div class="header-right-meta">
          <span class="network-badge">${profile.networkSpeed}</span>
          <i data-lucide="bell" style="width: 16px; height: 16px; cursor: pointer;"></i>
          <i data-lucide="help-circle" style="width: 16px; height: 16px; cursor: pointer;"></i>
          <button id="btn-sync-student-data" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; padding: 4px 10px; cursor: pointer; color: #ffffff; font-weight: 600; font-size: 0.75rem; display: flex; align-items: center; gap: 4px;">
            <i data-lucide="save" style="width: 14px; height: 14px;"></i> Save & Sync
          </button>
          <div class="avatar-badge">${profile.avatarInitials}</div>
        </div>
      </div>

      <!-- Student Profile Sub-bar -->
      <div class="student-bar">
        <div class="student-avatar-img">${profile.avatarInitials}</div>
        <div class="student-details">
          <h2>
            ${profile.name}
            <span class="status-active-pill"><i data-lucide="check" style="width: 10px; height: 10px;"></i> ${profile.status}</span>
          </h2>
          <div class="student-meta-text">
            Registration No: <strong>${profile.registrationNo}</strong> &nbsp;•&nbsp; ${profile.program}
          </div>
        </div>
      </div>
    </header>
  `;
}
