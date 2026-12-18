document.addEventListener("DOMContentLoaded", () => {
    // Set to "/your-repo-name/" on GitHub Pages project sites, or "/" on custom/user sites
    const SITE_BASE = "/portfolio/";

    function normalizeBase(base) {
        if (!base) return "/";
        const withLeading = base.startsWith("/") ? base : `/${base}`;
        return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
    }

    const baseUrl = normalizeBase(SITE_BASE);

    function resolveAssetPath(path) {
        if (!path) return "";
        if (path.startsWith("http://") || path.startsWith("https://")) {
            return path;
        }
        const cleaned = path.replace(/^(\.\.\/)+/, "").replace(/^\/+/, "");
        return `${baseUrl}${cleaned}`;
    }

    function getLanguageClass(filePath) {
        const lower = (filePath || "").toLowerCase();
        if (lower.endsWith(".cpp") || lower.endsWith(".cc") || lower.endsWith(".cxx") || lower.endsWith(".h") || lower.endsWith(".hpp")) {
            return "language-cpp";
        }
        return "language-csharp";
    }

    // =========================
    // PROJECT GRID
    // =========================
    const grid = document.querySelector(".projects-grid");
    if (grid && grid.children.length % 2 === 1) {
        grid.classList.add("odd-count");
    }

    // =========================
    // CODE VIEWER SYSTEM
    // =========================
    const codeDisplay = document.getElementById("code-display");

    if (codeDisplay) {
        const targetCodeEl = codeDisplay.tagName === "CODE"
            ? codeDisplay
            : codeDisplay.querySelector("code") || codeDisplay;

        function setCodeLanguage(filePath) {
            const langClass = getLanguageClass(filePath);
            targetCodeEl.classList.remove("language-csharp", "language-cpp", "language-cs");
            targetCodeEl.classList.add(langClass);
            if (codeDisplay !== targetCodeEl) {
                codeDisplay.classList.remove("language-csharp", "language-cpp", "language-cs");
                codeDisplay.classList.add(langClass);
            }
        }

        function highlightCode() {
            if (typeof Prism !== "undefined" && typeof Prism.highlightElement === "function") {
                Prism.highlightElement(targetCodeEl);
            }
        }

        function loadCodeFile(path) {
            const resolvedPath = resolveAssetPath(path);
            setCodeLanguage(path);
            targetCodeEl.textContent = "Loading code...";

            fetch(resolvedPath)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Could not load ${resolvedPath} (HTTP ${response.status})`);
                    }
                    return response.text();
                })
                .then(text => {
                    targetCodeEl.textContent = text;
                    highlightCode();
                })
                .catch(error => {
                    targetCodeEl.textContent = error.message;
                });
        }

        function setActiveButton(activeButton, buttonGroupSelector) {
            document.querySelectorAll(buttonGroupSelector).forEach(btn => {
                btn.classList.remove("active");
            });
            if (activeButton) {
                activeButton.classList.add("active");
            }
        }

        const fileButtons = document.querySelectorAll("[data-file]");
        if (fileButtons.length > 0) {
            fileButtons.forEach(btn => {
                btn.addEventListener("click", () => {
                    setActiveButton(btn, "[data-file]");
                    loadCodeFile(btn.dataset.file);
                });
            });
            fileButtons[0].classList.add("active");
            loadCodeFile(fileButtons[0].dataset.file);
        }

        const fileButtonsContainer = document.getElementById("file-buttons");

        if (fileButtonsContainer) {
            const fileMap = {
                audio: [
                    { name: "Room Sounds", path: "../../assets/code/papertrailcode/audio/RoomSound.cs" }
                ],
                dialogue: [
                    { name: "Dialogue Display", path: "../../assets/code/papertrailcode/dialogue/DialogueDisplay.cs" },
                    { name: "Dialogue System", path: "../../assets/code/papertrailcode/dialogue/DialogueSystem.cs" }
                ],
                door: [
                    { name: "Door Code", path: "../../assets/code/papertrailcode/door/Door.cs" },
                    { name: "Door Interactor", path: "../../assets/code/papertrailcode/door/DoorInteractor.cs" },
                    { name: "Keycard", path: "../../assets/code/papertrailcode/door/Keycard.cs" },
                    { name: "Keypad", path: "../../assets/code/papertrailcode/door/Keypad.cs" },
                    { name: "Keypad Interactor", path: "../../assets/code/papertrailcode/door/KeypadInteractor.cs" },
                    { name: "Keypad UI", path: "../../assets/code/papertrailcode/door/KeypadUIManager.cs" },
                    { name: "Riddle UI", path: "../../assets/code/papertrailcode/door/RiddleUIManager.cs" }
                ],
                interactables: [
                    { name: "Grab Objects", path: "../../assets/code/papertrailcode/interactables/GrabObjects.cs" },
                    { name: "Note Code", path: "../../assets/code/papertrailcode/interactables/Note.cs" },
                    { name: "Note UI", path: "../../assets/code/papertrailcode/interactables/NoteUIManager.cs" },
                    { name: "Refill Code", path: "../../assets/code/papertrailcode/interactables/WaterRefilStation.cs" }
                ],
                loadlevel: [
                    { name: "Load Level", path: "../../assets/code/papertrailcode/loadlevel/LoadLevelButtonBridge.cs" }
                ],
                monsters: [
                    { name: "Jumpscare Code", path: "../../assets/code/papertrailcode/monsters/JumpscareAction.cs" },
                    { name: "Monster Patrol", path: "../../assets/code/papertrailcode/monsters/MonsterPatrolChase.cs" }
                ],
                projectiles: [
                    { name: "Flame Code", path: "../../assets/code/papertrailcode/projectiles/Flame.cs" },
                    { name: "Water Code", path: "../../assets/code/papertrailcode/projectiles/WaterProjectile.cs" },
                    { name: "Water Thrower", path: "../../assets/code/papertrailcode/projectiles/WaterThrower.cs" }
                ],
                shadowfollow: [
                    { name: "Shadow Follow", path: "../../assets/code/papertrailcode/shadowfollow/ShadowFollow.cs" }
                ],
                uitoggle: [
                    { name: "UI Toggle", path: "../../assets/code/papertrailcode/uitoggle/UIToggleManager.cs" }
                ],
                audioscripts: [
                    { name: "Audio Manager", path: "../../assets/code/whiskerwoodscode/audio/AudioManager.cs" }
                ],
                characterselect: [
                    { name: "Character", path: "../../assets/code/whiskerwoodscode/characterselect/Character.cs" },
                    { name: "Character Database", path: "../../assets/code/whiskerwoodscode/characterselect/CharacterDatabase.cs" },
                    { name: "Character Manager", path: "../../assets/code/whiskerwoodscode/characterselect/CharacterManager.cs" },
                    { name: "Player Code", path: "../../assets/code/whiskerwoodscode/characterselect/Player.cs" }
                ],
                hazard: [
                    { name: "Dialogue Balloon Edit", path: "../../assets/code/whiskerwoodscode/hazard/GMGDialogueBalloonAction.cs" },
                    { name: "Hazard Destruction", path: "../../assets/code/whiskerwoodscode/hazard/HazardDestruction.cs" }
                ],
                inventory: [
                    { name: "Dropped Item", path: "../../assets/code/whiskerwoodscode/inventory/DroppedItem.cs" },
                    { name: "Inventory Item", path: "../../assets/code/whiskerwoodscode/inventory/InventoryItem.cs" },
                    { name: "Inventory Item Manager", path: "../../assets/code/whiskerwoodscode/inventory/InventoryItemsManager.cs" },
                    { name: "Inventory Slot", path: "../../assets/code/whiskerwoodscode/inventory/InventorySlot.cs" },
                    { name: "Item Code", path: "../../assets/code/whiskerwoodscode/inventory/Item.cs" },
                    { name: "Item Database", path: "../../assets/code/whiskerwoodscode/inventory/ItemDatabase.cs" },
                    { name: "Item Database Manager", path: "../../assets/code/whiskerwoodscode/inventory/ItemDatabaseManager.cs" },
                    { name: "UI Manager", path: "../../assets/code/whiskerwoodscode/inventory/UIManager.cs" }
                ],
                planting: [
                    { name: "Day Manager", path: "../../assets/code/whiskerwoodscode/planting/DayManager.cs" },
                    { name: "Day Pass Button", path: "../../assets/code/whiskerwoodscode/planting/DayPassButton.cs" },
                    { name: "Plant Code", path: "../../assets/code/whiskerwoodscode/planting/Plant.cs" },
                    { name: "Plant Manager", path: "../../assets/code/whiskerwoodscode/planting/PlantManager.cs" },
                    { name: "Seed Plant Manager", path: "../../assets/code/whiskerwoodscode/planting/SeedPlantManager.cs" }
                ],
                quest: [
                    { name: "Game Data", path: "../../assets/code/whiskerwoodscode/quest/GameData.cs" },
                    { name: "Quest Code", path: "../../assets/code/whiskerwoodscode/quest/Quest.cs" },
                    { name: "Quest List Manager", path: "../../assets/code/whiskerwoodscode/quest/QuestListManager.cs" }
                ],
                selling: [
                    { name: "Customer Code", path: "../../assets/code/whiskerwoodscode/selling/Customer.cs" },
                    { name: "Customer Manager", path: "../../assets/code/whiskerwoodscode/selling/CustomerManager.cs" }
                ],
                spawn: [
                    { name: "Level Loader", path: "../../assets/code/whiskerwoodscode/spawn/LevelLoader.cs" },
                    { name: "Quit Game", path: "../../assets/code/whiskerwoodscode/spawn/QuitGameScript.cs" },
                    { name: "Spawn Manager Forest", path: "../../assets/code/whiskerwoodscode/spawn/SceneSpawnManagerForest.cs" },
                    { name: "Spawn Manager Greenhouse", path: "../../assets/code/whiskerwoodscode/spawn/SceneSpawnManagerGreenhouse.cs" },
                    { name: "Spawn Manager Outside", path: "../../assets/code/whiskerwoodscode/spawn/SceneSpawnManagerOutside.cs" },
                    { name: "Spawn Manager Shop", path: "../../assets/code/whiskerwoodscode/spawn/SceneSpawnManagerShop.cs" },
                    { name: "Spawn Manager Shop Window", path: "../../assets/code/whiskerwoodscode/spawn/SceneSpawnManagerShopWindow.cs" },
                    { name: "Spawn Manager", path: "../../assets/code/whiskerwoodscode/spawn/SpawnManager.cs" }
                ]
            };

            document.querySelectorAll("[data-folder]").forEach(folderButton => {
                folderButton.addEventListener("click", () => {
                    setActiveButton(folderButton, "[data-folder]");

                    const folderKey = folderButton.dataset.folder;
                    const files = fileMap[folderKey] || [];

                    fileButtonsContainer.innerHTML = "";

                    if (files.length === 0) {
                        targetCodeEl.textContent = "No files found for this category.";
                        return;
                    }

                    files.forEach((file, index) => {
                        const btn = document.createElement("button");
                        btn.type = "button";
                        btn.className = "top-button";
                        btn.textContent = file.name;

                        btn.addEventListener("click", () => {
                            setActiveButton(btn, "#file-buttons .top-button");
                            loadCodeFile(file.path);
                        });

                        fileButtonsContainer.appendChild(btn);

                        if (index === 0) {
                            btn.classList.add("active");
                            loadCodeFile(file.path);
                        }
                    });
                });
            });

            const firstFolderButton = document.querySelector("[data-folder]");
            if (firstFolderButton) {
                firstFolderButton.click();
            }
        }
    }

    // =========================
    // BLUEPRINT SHOWCASE SYSTEM
    // =========================
    const blueprintButtons = document.querySelectorAll(".blueprint-button");
    const blueprints = document.querySelectorAll(".blueprint-item");

    if (blueprintButtons.length > 0) {
        blueprintButtons.forEach(button => {
            button.addEventListener("click", () => {
                const target = button.dataset.blueprint;

                blueprintButtons.forEach(btn => btn.classList.remove("active"));
                blueprints.forEach(section => section.classList.remove("active"));

                button.classList.add("active");
                const targetEl = document.getElementById(target);
                if (targetEl) {
                    targetEl.classList.add("active");
                }
            });
        });

        blueprintButtons[0].click();
    }

    // =========================
    // FULLSCREEN MODAL
    // =========================
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const images = document.querySelectorAll(".blueprint-image");
    const closeBtn = document.querySelector(".close-modal");

    if (modal && modalImg && images.length > 0 && closeBtn) {
        images.forEach(img => {
            img.addEventListener("click", () => {
                modal.style.display = "block";
                modalImg.src = img.src;
            });
        });

        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                modal.style.display = "none";
            }
        });
    }
});