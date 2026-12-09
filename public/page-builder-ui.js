(function () {
  const builder = window.BHCPageBuilder;
  const escape = builder.escapeHtml;
  const labels = { text: "Text box", image: "Image", testimonials: "Testimonial carousel" };
  const imageTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

  function canEdit() {
    return Boolean(state.session?.accessToken && state.session.userId === state.superAdminVerifiedFor && state.role === "admin" && state.profile?.is_super_admin);
  }

  async function load() {
    try {
      const rows = await supabaseSelect("job_board_layouts", "select=sections&id=eq.default&limit=1");
      state.boardSections = builder.normalizeSections(rows[0]?.sections);
      state.boardDraftSections = structuredClone(state.boardSections);
    } catch (error) {
      state.boardSections = [];
      state.boardDraftSections = [];
    }
  }

  function renderPublic() {
    const sections = state.boardLayoutPreview && canEdit() ? state.boardDraftSections : state.boardSections;
    for (const [placement, id] of [["before", "jobBoardSectionsBefore"], ["after", "jobBoardSectionsAfter"]]) {
      const container = document.getElementById(id);
      if (!container) continue;
      container.innerHTML = sections.filter((section) => section.placement === placement)
        .map((section) => builder.renderSection(section, state.carouselPositions[section.id] || 0)).join("");
      container.hidden = !container.innerHTML;
    }
    const notice = document.getElementById("boardLayoutPreviewNotice");
    if (notice) notice.hidden = !(state.boardLayoutPreview && canEdit());
  }

  function selected() {
    return state.boardDraftSections.find((section) => section.id === state.selectedBoardSectionId);
  }

  function field(label, name, value, type = "text", extra = "") {
    return `<label class="field"><span>${label}</span><input type="${type}" data-board-field="${name}" value="${escape(value)}" ${extra}></label>`;
  }

  function renderEditor() {
    const panel = document.getElementById("pageBuilderPanel");
    if (!panel) return;
    panel.hidden = !canEdit();
    if (!canEdit()) return;
    const list = document.getElementById("pageBuilderList");
    const editor = document.getElementById("pageBuilderEditor");
    list.innerHTML = state.boardDraftSections.length ? state.boardDraftSections.map((section, index) => `
      <div class="page-builder-list-item${section.id === state.selectedBoardSectionId ? " is-selected" : ""}">
        <button type="button" data-board-select="${escape(section.id)}"><strong>${escape(section.title || labels[section.type])}</strong><small>${labels[section.type]} · ${section.placement === "before" ? "Above jobs" : "Below jobs"}</small></button>
        <div class="page-builder-order">
          <button type="button" data-board-move="-1" data-board-id="${escape(section.id)}" aria-label="Move section up" ${index === 0 ? "disabled" : ""}>↑</button>
          <button type="button" data-board-move="1" data-board-id="${escape(section.id)}" aria-label="Move section down" ${index === state.boardDraftSections.length - 1 ? "disabled" : ""}>↓</button>
        </div>
      </div>`).join("") : `<p class="page-builder-empty">Add a text box, image, or testimonial carousel to start building the page.</p>`;
    const section = selected();
    if (!section) {
      editor.innerHTML = `<p class="page-builder-empty">Select a section to edit its content and appearance.</p>`;
      return;
    }
    let content = "";
    if (section.type === "text") {
      content = `<label class="field wide"><span>Text</span></label><div class="page-builder-rich-toolbar" aria-label="Text formatting">
        <button type="button" data-rich-command="bold" title="Bold"><b>B</b></button>
        <button type="button" data-rich-command="italic" title="Italic"><i>I</i></button>
        <button type="button" data-rich-command="underline" title="Underline"><u>U</u></button>
        <button type="button" data-rich-command="insertUnorderedList" title="Bulleted list">• List</button>
        <button type="button" data-rich-command="insertOrderedList" title="Numbered list">1. List</button>
      </div><div class="page-builder-rich-input" id="pageBuilderRichText" contenteditable="true" role="textbox" aria-label="Section text" aria-multiline="true">${builder.sanitizeRichHtml(section.bodyHtml)}</div>`;
    } else if (section.type === "image") {
      content = `<div class="page-builder-grid">${field("Image URL", "imageUrl", section.imageUrl, "url")}${field("Alternative text", "imageAlt", section.imageAlt)}</div>
        <label class="field wide"><span>Upload an image (PNG, JPEG, WebP, or GIF; up to 5 MB)</span><input id="pageBuilderImageUpload" type="file" accept="image/png,image/jpeg,image/webp,image/gif"></label>
        ${field("Caption", "caption", section.caption)}`;
    } else {
      content = `<div class="page-builder-testimonials">${section.testimonials.map((item, index) => `<div class="page-builder-testimonial-item">
        <div class="page-builder-testimonial-head"><strong>Testimonial ${index + 1}</strong><button type="button" class="text-link" data-remove-testimonial="${index}">Remove</button></div>
        <label class="field wide"><span>Quote</span><textarea rows="3" data-testimonial-index="${index}" data-testimonial-field="quote">${escape(item.quote)}</textarea></label>
        <div class="page-builder-grid">${["name", "detail", "imageUrl"].map((name) => `<label class="field"><span>${{name:"Name",detail:"Role or detail",imageUrl:"Photo URL"}[name]}</span><input data-testimonial-index="${index}" data-testimonial-field="${name}" value="${escape(item[name])}"></label>`).join("")}</div>
      </div>`).join("")}</div><button type="button" class="secondary-action" id="addBoardTestimonial" ${section.testimonials.length >= 12 ? "disabled" : ""}>+ Add testimonial</button>`;
    }
    const style = section.style;
    editor.innerHTML = `<div class="page-builder-editor-head"><h3>Edit ${labels[section.type].toLowerCase()}</h3><button type="button" class="text-link" id="removeBoardSection">Remove section</button></div>
      <div class="page-builder-grid">${field("Heading", "title", section.title)}<label class="field"><span>Placement</span><select data-board-field="placement"><option value="before" ${section.placement === "before" ? "selected" : ""}>Above job listings</option><option value="after" ${section.placement === "after" ? "selected" : ""}>Below job listings</option></select></label></div>
      ${content}<h4>Appearance</h4><div class="page-builder-grid">
      ${field("Background", "background", style.background, "color", 'data-board-style="true"')}
      ${field("Text color", "text", style.text, "color", 'data-board-style="true"')}
      ${field("Accent color", "accent", style.accent, "color", 'data-board-style="true"')}
      ${field("Heading size (px)", "headingSize", style.headingSize, "number", 'min="20" max="64" data-board-style="true"')}
      ${field("Body size (px)", "bodySize", style.bodySize, "number", 'min="13" max="24" data-board-style="true"')}
      ${field("Spacing (px)", "spacing", style.spacing, "number", 'min="12" max="96" data-board-style="true"')}
      <label class="field"><span>Text alignment</span><select data-board-field="alignment" data-board-style="true"><option value="left" ${style.alignment === "left" ? "selected" : ""}>Left</option><option value="center" ${style.alignment === "center" ? "selected" : ""}>Center</option></select></label>
      </div>`;
  }

  function message(value) { showMessage("#pageBuilderMessage", value); }

  function setup() {
    const panel = document.getElementById("pageBuilderPanel");
    panel.addEventListener("mousedown", (event) => {
      if (event.target.closest("[data-rich-command]")) event.preventDefault();
    });
    panel.addEventListener("click", (event) => {
      if (!canEdit()) return;
      const add = event.target.closest("[data-add-board-section]");
      if (add) {
        if (state.boardDraftSections.length >= 30) return message("The page can have up to 30 sections.");
        const section = builder.newSection(add.dataset.addBoardSection);
        state.boardDraftSections.push(section);
        state.selectedBoardSectionId = section.id;
        renderEditor();
        return;
      }
      const choose = event.target.closest("[data-board-select]");
      if (choose) { state.selectedBoardSectionId = choose.dataset.boardSelect; renderEditor(); return; }
      const move = event.target.closest("[data-board-move]");
      if (move) {
        const index = state.boardDraftSections.findIndex((section) => section.id === move.dataset.boardId);
        const target = index + Number(move.dataset.boardMove);
        if (index >= 0 && target >= 0 && target < state.boardDraftSections.length) {
          [state.boardDraftSections[index], state.boardDraftSections[target]] = [state.boardDraftSections[target], state.boardDraftSections[index]];
          renderEditor();
        }
        return;
      }
      if (event.target.closest("#removeBoardSection")) {
        state.boardDraftSections = state.boardDraftSections.filter((section) => section.id !== state.selectedBoardSectionId);
        state.selectedBoardSectionId = state.boardDraftSections[0]?.id || "";
        renderEditor();
        return;
      }
      if (event.target.closest("#addBoardTestimonial")) {
        const section = selected();
        if (section?.testimonials.length < 12) section.testimonials.push({ quote: "", name: "", detail: "", imageUrl: "" });
        renderEditor();
        return;
      }
      const removeTestimonial = event.target.closest("[data-remove-testimonial]");
      if (removeTestimonial) { selected()?.testimonials.splice(Number(removeTestimonial.dataset.removeTestimonial), 1); renderEditor(); return; }
      const command = event.target.closest("[data-rich-command]");
      if (command) { document.getElementById("pageBuilderRichText").focus(); document.execCommand(command.dataset.richCommand); selected().bodyHtml = builder.sanitizeRichHtml(document.getElementById("pageBuilderRichText").innerHTML); return; }
    });
    panel.addEventListener("input", (event) => {
      if (!canEdit()) return;
      const section = selected();
      if (!section) return;
      if (event.target.id === "pageBuilderRichText") { section.bodyHtml = builder.sanitizeRichHtml(event.target.innerHTML); return; }
      if (event.target.dataset.testimonialField) {
        const item = section.testimonials[Number(event.target.dataset.testimonialIndex)];
        if (item) item[event.target.dataset.testimonialField] = event.target.value;
        return;
      }
      if (event.target.dataset.boardField) {
        const key = event.target.dataset.boardField;
        if (event.target.dataset.boardStyle) section.style[key] = event.target.value;
        else section[key] = event.target.value;
        if (key === "title" || key === "placement") {
          const listButton = panel.querySelector(`[data-board-select="${section.id}"]`);
          if (listButton) listButton.innerHTML = `<strong>${escape(section.title || labels[section.type])}</strong><small>${labels[section.type]} · ${section.placement === "before" ? "Above jobs" : "Below jobs"}</small>`;
        }
      }
    });
    panel.addEventListener("change", async (event) => {
      if (event.target.id !== "pageBuilderImageUpload" || !canEdit()) return;
      const file = event.target.files?.[0];
      if (!file) return;
      if (!imageTypes.has(file.type) || file.size > 5 * 1024 * 1024) return message("Choose a PNG, JPEG, WebP, or GIF image under 5 MB.");
      const sectionId = state.selectedBoardSectionId;
      const extension = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" }[file.type];
      const path = `${crypto.randomUUID()}.${extension}`;
      message("Uploading image…");
      try {
        const response = await fetch(`${env.supabaseUrl}/storage/v1/object/job-board-media/${path}`, {
          method: "POST",
          headers: { apikey: env.supabaseAnonKey, Authorization: `Bearer ${state.session.accessToken}`, "Content-Type": file.type },
          body: file
        });
        if (!response.ok) throw new Error(await response.text());
        const target = state.boardDraftSections.find((item) => item.id === sectionId);
        if (target) { target.imageUrl = `${env.supabaseUrl}/storage/v1/object/public/job-board-media/${path}`; target.imageAlt ||= file.name.replace(/\.[^.]+$/, ""); renderEditor(); }
        message("Image uploaded. Publish the layout to show it on the site.");
      } catch (error) { message("Image upload failed. Check the migration and super admin access."); }
    });
    document.getElementById("previewBoardLayout").addEventListener("click", () => {
      if (!canEdit()) return;
      state.boardLayoutPreview = true;
      renderApplicantPortal();
      showView("applicant");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.getElementById("publishBoardLayout").addEventListener("click", async () => {
      if (!canEdit()) return;
      const sections = builder.normalizeSections(state.boardDraftSections);
      message("Publishing layout…");
      try {
        const rows = await supabasePatch("job_board_layouts", "id=eq.default", { sections, updated_by: state.session.userId }, true);
        if (!rows?.length) throw new Error("No row updated");
        state.boardSections = builder.normalizeSections(rows[0].sections);
        state.boardDraftSections = structuredClone(state.boardSections);
        state.boardLayoutPreview = false;
        renderApplicantPortal();
        renderEditor();
        message("Layout published to the job listing page.");
      } catch (error) { message("Could not publish. Check the migration and super admin access."); }
    });
    document.getElementById("jobBoardSectionsBefore").parentElement.addEventListener("click", (event) => {
      const button = event.target.closest("[data-carousel-step]");
      if (!button) return;
      state.carouselPositions[button.dataset.carouselId] = (state.carouselPositions[button.dataset.carouselId] || 0) + Number(button.dataset.carouselStep);
      renderPublic();
    });
    document.getElementById("backToBoardEditor")?.addEventListener("click", () => {
      showView("hr");
      state.hrSection = "settings";
      renderHrWorkspace();
      document.getElementById("pageBuilderPanel").scrollIntoView({ behavior: "smooth" });
    });
  }

  window.BHCPageBuilderApp = { canEdit, load, renderPublic, renderEditor, setup };
})();
