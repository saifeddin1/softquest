document.addEventListener("DOMContentLoaded", () => {
  // --- DATA SIMULATION ---
  let currentUser = {
    id: null,
    name: null,
    avatar: null,
  };

  // This object holds the main profile data.
  const profileUser = {
    id: "user_alex_drake_123",
    name: "Alex Drake",
    title: "Galactic Code-smith",
    skills: {
      technical: {
        html: {
          name: "HTML5",
          level: "Level 9 - Markup Master",
          progress: 90,
          icon: "fab fa-html5",
          endorsements: [],
        },
        css: {
          name: "CSS3 & Animations",
          level: "Level 8 - Style Sorcerer",
          progress: 85,
          icon: "fab fa-css3-alt",
          endorsements: [
            {
              id: "user_jane_doe_456",
              name: "Jane Doe",
              avatar: "https://placehold.co/30x30/ff4b8d/ffffff?text=JD",
            },
            {
              id: "user_sam_smith_789",
              name: "Sam Smith",
              avatar: "https://placehold.co/30x30/f7b801/ffffff?text=SS",
            },
            {
              id: "user_bob_brown_321",
              name: "Bob Brown",
              avatar: "https://placehold.co/30x30/00f7ff/ffffff?text=BB",
            },
            {
              id: "user_alice_smith_111",
              name: "Alice Smith",
              avatar: "https://placehold.co/30x30/705fcc/ffffff?text=AS",
            },
          ],
        },
        js: {
          name: "JavaScript (ES6+)",
          level: "Level 7 - Logic Weaver",
          progress: 75,
          icon: "fab fa-js-square",
          endorsements: [],
        },
      },
      creative: {
        design: {
          name: "UI/UX Design",
          level: "Level 8 - Visionary",
          progress: 80,
          icon: "fas fa-vector-square",
          endorsements: [],
        },
      },
      interpersonal: {
        comm: {
          name: "Communication",
          level: "Level 9 - Grand Orator",
          progress: 95,
          icon: "fas fa-comments",
          endorsements: [
            {
              id: "user_sam_smith_789",
              name: "Sam Smith",
              avatar: "https://placehold.co/30x30/f7b801/ffffff?text=SS",
            },
          ],
        },
        lead: {
          name: "Leadership",
          level: "Level 7 - Team Captain",
          progress: 70,
          icon: "fas fa-sitemap",
          endorsements: [],
        },
      },
    },
    achievements: [
      { title: "Project Starter", icon: "fas fa-fire" },
      { title: "Git Guru", icon: "fas fa-code-branch" },
      { title: "First Deployment", icon: "fas fa-rocket" },
      { title: "Bug Squasher", icon: "fas fa-bug" },
      { title: "Team Player", icon: "fas fa-users-cog" },
    ],
  };

  // --- DOM ELEMENTS ---
  const authButton = document.getElementById("auth-button");
  const previewToggleBtn = document.getElementById("preview-toggle-btn");
  const saveButton = document.getElementById("save-button");
  const skillsSection = document.querySelector(".skills-section");
  const nameModal = document.getElementById("name-modal");
  const nameInput = document.getElementById("user-name-input");
  const startQuestBtn = document.getElementById("start-quest-btn");
  const addSkillBtns = document.querySelectorAll(".add-skill-btn");
  const addAchievementBtn = document.getElementById("add-achievement-btn");
  const achievementModal = document.getElementById("achievement-modal");
  const achievementTitleInput = document.getElementById(
    "achievement-title-input"
  );
  const achievementIconGrid = document.getElementById("icon-grid");
  const addAchievementModalBtn = document.getElementById(
    "add-achievement-btn-modal"
  );
  const cancelAchievementBtn = document.getElementById(
    "cancel-achievement-btn"
  );
  const savedModal = document.getElementById("saved-modal");
  const closeSavedModalBtn = document.getElementById("close-saved-modal-btn");
  const closeNameModalBtn = document.getElementById("close-name-modal-btn");

  let selectedIcon = "";

  // Icons available for new achievements
  const availableIcons = [
    "fas fa-star",
    "fas fa-certificate",
    "fas fa-medal",
    "fas fa-award",
    "fas fa-book",
    "fas fa-code",
    "fas fa-puzzle-piece",
    "fas fa-brain",
    "fas fa-lightbulb",
    "fas fa-chart-line",
    "fas fa-shield-alt",
    "fas fa-bolt",
  ];

  // --- FUNCTIONS ---

  /**
   * Generates a unique, but readable, ID for a new skill.
   * @param {string} skillName The name of the skill.
   * @returns {string} The new skill ID.
   */
  function generateSkillId(skillName) {
    return skillName.toLowerCase().replace(/\s/g, "-") + "-" + Date.now();
  }

  /**
   * Renders a single skill item HTML.
   * @param {string} skillId The skill's unique ID.
   * @param {object} skillData The skill data object.
   * @param {boolean} isOwner True if the current user is the profile owner.
   * @param {boolean} isEditing True if the app is in edit mode.
   * @returns {string} The HTML string for the skill item.
   */
  function renderSkillItem(skillId, skillData, isOwner, isEditing) {
    const isEditable = isOwner && isEditing;
    const editableAttr = isEditable
      ? 'contenteditable="true"'
      : 'contenteditable="false"';
    const progressElement = isEditing
      ? `<input type="range" min="0" max="100" value="${skillData.progress}" class="progress-bar-slider" />`
      : `<div class="progress-bar ${skillId}" style="width: ${skillData.progress}%;"></div>`;

    let actionsHtml = "";
    if (isOwner) {
      actionsHtml = `
                <button class="btn delete-skill-btn" data-skill-id="${skillId}">
                    <i class="fas fa-trash"></i>
                </button>`;
    } else {
      const hasEndorsed = skillData.endorsements.some(
        (e) => e.id === currentUser.id
      );
      actionsHtml = hasEndorsed
        ? `<button class="btn endorse-btn" disabled><i class="fas fa-check"></i> Endorsed</button>`
        : `<button class="btn endorse-btn"><i class="fas fa-medal"></i> Endorse</button>`;
    }

    return `
            <div class="skill-item" data-skill-id="${skillId}">
                <div class="skill-icon"><i class="${skillData.icon}"></i></div>
                <div class="skill-details">
                    <div class="name">
                        <span ${editableAttr}>${skillData.name}</span>
                        <span class="level" ${editableAttr}>${skillData.level}</span>
                    </div>
                    <div class="progress-bar-container">
                        ${progressElement}
                    </div>
                </div>
                <div class="skill-actions">${actionsHtml}</div>
                <div class="endorsements-container"></div>
            </div>`;
  }

  /**
   * Renders the endorsement avatars for a skill, with a "+x" if there are more than 3.
   * This function is now standalone to allow for targeted updates.
   * @param {HTMLElement} container The DOM element to render the endorsements into.
   * @param {Array<Object>} endorsements The array of endorsement objects.
   */
  function renderEndorsements(container, endorsements) {
    container.innerHTML = "";

    if (endorsements.length > 0) {
      const label = document.createElement("span");
      label.className = "endorsements-label";
      label.textContent = `Endorsed by:`;
      container.appendChild(label);

      const displayCount = Math.min(endorsements.length, 3);
      const remainingCount = endorsements.length - displayCount;

      // Render the first 3 (or fewer) avatars
      for (let i = 0; i < displayCount; i++) {
        const endorser = endorsements[i];
        const avatar = document.createElement("div");
        avatar.className = "endorser-avatar";
        avatar.style.backgroundImage = `url(${endorser.avatar})`;
        avatar.title = endorser.name;
        container.appendChild(avatar);
      }

      // Add the "+x" indicator if there are more than 3
      if (remainingCount > 0) {
        const moreSpan = document.createElement("span");
        moreSpan.className = "more-endorsements";
        moreSpan.textContent = `+${remainingCount}`;
        container.appendChild(moreSpan);
      }
    }
  }

  /**
   * Initializes the application state from local storage and renders the UI.
   */
  function initializeApp() {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      currentUser = JSON.parse(storedUser);
    }
    renderApp();
  }

  /**
   * Displays the name input modal.
   */
  function showNameModal() {
    nameModal.style.display = "flex";
    nameInput.focus();
    startQuestBtn.disabled = true;
  }

  /**
   * Hides the name input modal and saves the user's name.
   */
  function handleNameSubmission() {
    const userName = nameInput.value.trim();
    if (userName) {
      currentUser = {
        id:
          "user_" +
          userName.toLowerCase().replace(/\s/g, "_") +
          "_" +
          Date.now(),
        name: userName,
        avatar: `https://placehold.co/30x30/ff4b8d/ffffff?text=${userName
          .charAt(0)
          .toUpperCase()}${
          userName.split(" ")[1]
            ? userName.split(" ")[1].charAt(0).toUpperCase()
            : ""
        }`,
      };
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      nameModal.style.display = "none";
      renderApp();
    }
  }

  /**
   * The main function to render the UI based on the current state.
   */
  function renderApp(isEditing = false) {
    const isOwner = currentUser.id === profileUser.id;

    // Show/hide preview and save buttons
    if (isOwner) {
      previewToggleBtn.style.display = "inline-block";
      saveButton.style.display = isEditing ? "inline-block" : "none";
    } else {
      previewToggleBtn.style.display = "none";
      saveButton.style.display = "none";
    }

    // Show/hide owner-specific action buttons
    addAchievementBtn.style.display =
      isOwner && isEditing ? "inline-block" : "none";
    addSkillBtns.forEach(
      (btn) => (btn.style.display = isOwner && isEditing ? "block" : "none")
    );

    // Update button text
    previewToggleBtn.textContent = isEditing ? "Preview" : "Edit";
    previewToggleBtn.style.backgroundColor = isEditing
      ? "var(--endorse-color)"
      : "var(--accent-color)";

    // Update Profile Details (editable status)
    const profileNameEl = document.getElementById("profile-name");
    const profileTitleEl = document.getElementById("profile-title");
    profileNameEl.textContent = profileUser.name;
    profileTitleEl.textContent = profileUser.title;
    profileNameEl.contentEditable = isOwner && isEditing;
    profileTitleEl.contentEditable = isOwner && isEditing;

    // Render skills dynamically for each category
    for (const category in profileUser.skills) {
      const categoryList = document.getElementById(`${category}-skills-list`);
      categoryList.innerHTML = "";
      const skillsData = profileUser.skills[category];
      for (const skillId in skillsData) {
        const skillData = skillsData[skillId];
        const skillHtml = renderSkillItem(
          skillId,
          skillData,
          isOwner,
          isEditing
        );
        categoryList.insertAdjacentHTML("beforeend", skillHtml);

        // Attach event listener for the dynamically created progress slider
        const slider = categoryList.querySelector(
          `[data-skill-id="${skillId}"] .progress-bar-slider`
        );
        if (slider) {
          slider.addEventListener("input", (e) => {
            const progress = e.target.value;
            const skillItem = e.target.closest(".skill-item");
            const skillId = skillItem.dataset.skillId;
            profileUser.skills[category][skillId].progress = progress;
          });
        }
      }
    }

    // Update Skill Endorsements
    document.querySelectorAll(".skills-list").forEach((list) => {
      list.querySelectorAll(".skill-item").forEach((skillItem) => {
        // The fix: changed from skillItem.dataset.skill-id to skillItem.dataset.skillId
        const skillId = skillItem.dataset.skillId;
        const endorsementsContainer = skillItem.querySelector(
          ".endorsements-container"
        );

        let skillData = null;
        for (const category in profileUser.skills) {
          if (profileUser.skills[category][skillId]) {
            skillData = profileUser.skills[category][skillId];
            break;
          }
        }

        if (skillData) {
          renderEndorsements(endorsementsContainer, skillData.endorsements);
        }
      });
    });

    // Render achievements
    const badgesContainer = document.getElementById("badges-container");
    badgesContainer.innerHTML = "";
    profileUser.achievements.forEach((ach) => {
      const badge = document.createElement("div");
      badge.className = `badge unlocked`;
      badge.innerHTML = `<i class="${ach.icon}"></i><span class="tooltip">${ach.title}</span>`;
      badgesContainer.appendChild(badge);
    });

    // Update Auth Button
    setupAuthButton(isOwner);
  }

  /**
   * Toggles the contenteditable state for the editable fields.
   */
  function toggleEditMode(isEditing) {
    document.querySelectorAll("[contenteditable]").forEach((el) => {
      el.contentEditable = isEditing;
    });
    renderApp(isEditing);
  }

  /**
   * Sets up the functionality for the login/logout button.
   * @param {boolean} isOwner True if the logged-in user is the profile owner.
   */
  function setupAuthButton(isOwner) {
    if (isOwner) {
      authButton.textContent = "Logout";
      authButton.className = "btn auth-btn logout";
    } else {
      authButton.innerHTML = `<i class="fas fa-sign-in-alt"></i> Login as Alex`;
      authButton.className = "btn auth-btn";
    }
  }

  // --- EVENT LISTENERS ---

  // Listen for profile name and title changes when in edit mode
  document.getElementById("profile-name").addEventListener("input", (e) => {
    profileUser.name = e.target.textContent;
  });

  document.getElementById("profile-title").addEventListener("input", (e) => {
    profileUser.title = e.target.textContent;
  });

  skillsSection.addEventListener("input", (e) => {
    const target = e.target;
    const skillItem = target.closest(".skill-item");
    if (!skillItem) return;

    // The fix: changed from skillItem.dataset.skill-id to skillItem.dataset.skillId
    const skillId = skillItem.dataset.skillId;
    const category = skillItem.closest(".skills-category").dataset.category;
    const skillData = profileUser.skills[category][skillId];

    if (target.getAttribute("contenteditable")) {
      const nameSpan = skillItem.querySelector(
        ".skill-details .name span:first-child"
      );
      const levelSpan = skillItem.querySelector(
        ".skill-details .name span:last-child"
      );
      skillData.name = nameSpan.textContent;
      skillData.level = levelSpan.textContent;
    }
  });

  // Use event delegation for the "Endorse" buttons
  skillsSection.addEventListener("click", (e) => {
    const targetBtn = e.target.closest(".endorse-btn");
    if (targetBtn) {
      if (!currentUser.id) {
        showNameModal();
        targetBtn.dataset.tempEndorse = "true";
      } else {
        const skillItem = targetBtn.closest(".skill-item");
        // The fix: changed from skillItem.dataset.skill-id to skillItem.dataset.skillId
        const skillId = skillItem.dataset.skillId;
        const category = skillItem.closest(".skills-category").dataset.category;

        const skillData = profileUser.skills[category][skillId];
        const hasEndorsed = skillData.endorsements.some(
          (e) => e.id === currentUser.id
        );

        if (!hasEndorsed) {
          skillData.endorsements.push({
            id: currentUser.id,
            name: currentUser.name,
            avatar: currentUser.avatar,
          });

          // *** The Fix: Now update the specific skill's endorsement section ***
          const endorsementsContainer = skillItem.querySelector(
            ".endorsements-container"
          );
          renderEndorsements(endorsementsContainer, skillData.endorsements);

          // Disable the button to prevent re-endorsement
          targetBtn.disabled = true;
          targetBtn.innerHTML = `<i class="fas fa-check"></i> Endorsed`;
        }
      }
    }
  });

  // Add New Skill button handler
  addSkillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      const newSkillName = `New Skill ${
        Object.keys(profileUser.skills[category]).length + 1
      }`;
      const newSkillId = generateSkillId(newSkillName);

      profileUser.skills[category][newSkillId] = {
        name: newSkillName,
        level: "Level 1 - Novice",
        progress: 10,
        icon: "fas fa-star",
        endorsements: [],
      };
      renderApp(true);
    });
  });

  // Delete Skill button handler
  skillsSection.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".delete-skill-btn");
    if (deleteBtn) {
      const skillItem = deleteBtn.closest(".skill-item");
      // The fix: changed from skillItem.dataset.skill-id to skillItem.dataset.skillId
      const skillId = skillItem.dataset.skillId;
      const category = skillItem.closest(".skills-category").dataset.category;
      delete profileUser.skills[category][skillId];
      renderApp(true);
    }
  });

  // Add Achievement button handler
  addAchievementBtn.addEventListener("click", () => {
    achievementModal.style.display = "flex";
    achievementIconGrid.innerHTML = availableIcons
      .map((icon) => `<i class="icon-choice ${icon}"></i>`)
      .join("");
  });

  // Icon selection in modal
  achievementIconGrid.addEventListener("click", (e) => {
    const iconChoice = e.target.closest(".icon-choice");
    if (iconChoice) {
      document
        .querySelectorAll(".icon-choice")
        .forEach((icon) => icon.classList.remove("selected"));
      iconChoice.classList.add("selected");
      selectedIcon = iconChoice.className
        .replace("icon-choice selected", "")
        .trim();
    }
  });

  // Add button in modal
  addAchievementModalBtn.addEventListener("click", () => {
    const title = achievementTitleInput.value.trim();
    if (title && selectedIcon) {
      profileUser.achievements.push({
        title: title,
        icon: selectedIcon,
      });

      achievementTitleInput.value = "";
      selectedIcon = "";
      achievementModal.style.display = "none";
      renderApp(true);
    }
  });

  // Cancel button in modal
  cancelAchievementBtn.addEventListener("click", () => {
    achievementModal.style.display = "none";
    achievementTitleInput.value = "";
    selectedIcon = "";
  });

  // Disable 'Let's Go!' button until something is typed in the name input
  nameInput.addEventListener("input", () => {
    startQuestBtn.disabled = nameInput.value.trim() === "";
  });

  // The 'Let's Go!' button handler for the name modal
  startQuestBtn.addEventListener("click", () => {
    handleNameSubmission();
    const pendingEndorseBtn = document.querySelector(
      '[data-temp-endorse="true"]'
    );
    if (pendingEndorseBtn) {
      const skillItem = pendingEndorseBtn.closest(".skill-item");
      // The fix: changed from skillItem.dataset.skill-id to skillItem.dataset.skillId
      const skillId = skillItem.dataset.skillId;
      const category = skillItem.closest(".skills-category").dataset.category;

      const newEndorsement = {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
      };
      profileUser.skills[category][skillId].endorsements.push(newEndorsement);

      pendingEndorseBtn.removeAttribute("data-temp-endorse");

      // *** The Fix: Now update the specific skill's endorsement section after name is provided ***
      const endorsementsContainer = skillItem.querySelector(
        ".endorsements-container"
      );
      renderEndorsements(
        endorsementsContainer,
        profileUser.skills[category][skillId].endorsements
      );
      pendingEndorseBtn.disabled = true;
      pendingEndorseBtn.innerHTML = `<i class="fas fa-check"></i> Endorsed`;
    }
  });

  // Close button for name modal
  closeNameModalBtn.addEventListener("click", () => {
    nameModal.style.display = "none";
  });

  // Event listener for the main Preview/Edit toggle button
  previewToggleBtn.addEventListener("click", () => {
    const isEditing = previewToggleBtn.textContent === "Edit";
    toggleEditMode(isEditing);
  });

  // Event listener for the new Save button
  saveButton.addEventListener("click", () => {
    toggleEditMode(false); // Switch to preview mode
    savedModal.style.display = "flex"; // Show the success modal
  });

  // Event listener for the Close button on the success modal
  closeSavedModalBtn.addEventListener("click", () => {
    savedModal.style.display = "none";
  });

  authButton.addEventListener("click", () => {
    if (localStorage.getItem("currentUser")) {
      localStorage.removeItem("currentUser");
      window.location.reload();
    } else {
      currentUser = {
        id: profileUser.id,
        name: profileUser.name,
        avatar: `https://placehold.co/30x30/00f7ff/ffffff?text=AD`,
      };
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      renderApp();
    }
  });

  // --- INITIAL LOAD ---
  initializeApp();
});
