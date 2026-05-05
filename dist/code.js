(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

  // main.js
  var { widget } = figma;
  var { useSyncedState, usePropertyMenu, AutoLayout, Text } = widget;
  var W = 480;
  var SELECTION_GROUPS = [
    { label: "Design & Content", ids: ["wcag-designer", "ux-design"] },
    { label: "Development", ids: ["wcag-developer"] }
  ];
  var CHECKLISTS = [
    {
      id: "wcag-designer",
      name: "WCAG 2.1 AA \u2014 Designers",
      fullName: "WCAG 2.1 AA Accessibility Checklist",
      audience: "UX Designers \xB7 UI Designers \xB7 Content Writers",
      sections: [
        {
          id: "d-1-1",
          title: "1.1 Text & Language",
          group: "1. Content",
          items: [
            { id: "d-1-1-1", text: "Write in plain, conversational language that is easy to understand. Avoid overly technical or formal phrasing where simpler alternatives exist. (3.1.2 / 3.1.5)" },
            { id: "d-1-1-2", text: "Explain or define all acronyms, jargon, and unfamiliar terms on first use \u2014 via inline copy, a tooltip, or a glossary. (3.1.2)" },
            { id: "d-1-1-3", text: 'Use inclusive language. Avoid ability-specific verbs such as "see," "watch," "look," or "click" \u2014 use "view," "review," "select," or "choose" instead.' },
            { id: "d-1-1-4", text: "Avoid figures of speech, idioms, metaphors, and unnecessary abbreviations that may not translate literally or across audiences. (3.1.2 / 3.1.4 / 3.1.5)" },
            { id: "d-1-1-5", text: 'Instructions do not rely on sensory characteristics alone (e.g., "click the round button" or "see the info on the left"). Instructions name the element or describe the action. (1.3.3)' },
            { id: "d-1-1-6", text: 'Copy does not use directional language ("above," "below," "to the right") as the sole way to locate content. (1.3.3)' }
          ]
        },
        {
          id: "d-1-2",
          title: "1.2 Headings & Page Structure",
          group: "1. Content",
          items: [
            { id: "d-1-2-1", text: "Headings (H1\u2013H6) are used to communicate hierarchy, not to style text. (1.3.1)" },
            { id: "d-1-2-2", text: "Heading levels are not skipped (e.g., no jumping from H2 to H4). (1.3.1)" },
            { id: "d-1-2-3", text: "Each heading accurately describes the content that follows it. (2.4.6)" },
            { id: "d-1-2-4", text: "There is only one H1 per page, and it matches or closely relates to the page title. (2.4.6)" }
          ]
        },
        {
          id: "d-1-3",
          title: "1.3 Links & Navigation",
          group: "1. Content",
          items: [
            { id: "d-1-3-1", text: 'Every link has a descriptive label. Avoid "click here," "read more," or "learn more" without additional context. (2.4.4)' },
            { id: "d-1-3-2", text: "Hyperlink wording is consistent \u2014 links that go to the same destination use the same (or very similar) label. (2.4.4)" },
            { id: "d-1-3-3", text: "If a link opens in a new tab or window, this is communicated in the link text or via a visible/accessible indicator. (2.4.4)" },
            { id: "d-1-3-4", text: "There are multiple ways to find a page (e.g., navigation menu + search, or sitemap). (2.4.5)" },
            { id: "d-1-3-5", text: "Navigation labels and components are consistent across pages \u2014 repeated in the same order and location. (3.2.3 / 3.2.4)" }
          ]
        },
        {
          id: "d-1-4",
          title: "1.4 Images & Alternative Text",
          group: "1. Content",
          items: [
            { id: "d-1-4-1", text: "Complex images (charts, diagrams, infographics) include a long description \u2014 either in the surrounding text, a caption, or a linked page. (1.1.1)" },
            { id: "d-1-4-2", text: "Text is not embedded inside images unless it is purely decorative or essential (e.g., a logo). (1.4.5)" },
            { id: "d-1-4-3", text: "CAPTCHAs provide an alternative (audio or text-based) method. (1.1.1)" }
          ]
        },
        {
          id: "d-1-5",
          title: "1.5 Video & Audio",
          group: "1. Content",
          items: [
            { id: "d-1-5-1", text: 'Introduce all audio and video media with a brief lead-in sentence (e.g., "Check out the following podcast..." or "Review this video for an overview of..."). This sets context for all users.' },
            { id: "d-1-5-2", text: "Prerecorded video has accurate captions. Auto-generated captions must be reviewed and corrected. (1.2.2)" },
            { id: "d-1-5-3", text: "Live video has real-time captions. (1.2.4)" },
            { id: "d-1-5-4", text: "Prerecorded video with meaningful visuals includes an audio description or a text transcript that describes visual content. (1.2.5)" },
            { id: "d-1-5-5", text: "Audio-only content (podcasts, recordings) has a text transcript. (1.2.1)" },
            { id: "d-1-5-6", text: "Video-only content (silent animations) has a text or audio alternative. (1.2.1)" },
            { id: "d-1-5-7", text: "Audio that plays automatically for more than 3 seconds can be paused, stopped, or muted by the user. (1.4.2)" }
          ]
        },
        {
          id: "d-1-6",
          title: "1.6 Forms & Error Handling",
          group: "1. Content",
          items: [
            { id: "d-1-6-1", text: "Every form field has a visible, persistent label. Placeholder text alone does not count as a label. (1.3.1 / 3.3.2)" },
            { id: "d-1-6-2", text: "Labels are clear, descriptive, and specific \u2014 they tell the user exactly what to enter into the field. (1.3.5)" },
            { id: "d-1-6-3", text: "Required fields are identified \u2014 not by color alone. (1.3.1 / 1.4.1)" },
            { id: "d-1-6-4", text: "Error messages identify the field in error and describe the problem in plain language. (3.3.1)" },
            { id: "d-1-6-5", text: "Where possible, error messages suggest how to fix the issue. (3.3.3)" },
            { id: "d-1-6-6", text: "For high-stakes submissions (purchases, legal agreements, account changes), users can review, correct, or confirm before final submission. (3.3.4)" },
            { id: "d-1-6-7", text: "Success, error, and warning confirmations are communicated clearly \u2014 not by color change alone. (1.4.1)" }
          ]
        },
        {
          id: "d-1-7",
          title: "1.7 Notifications & Dynamic Content",
          group: "1. Content",
          items: [
            { id: "d-1-7-1", text: "If a time limit exists, users are warned before it expires and can extend or disable it. (2.2.1)" },
            { id: "d-1-7-2", text: "Session timeouts give the user adequate warning before logging out. (2.2.1)" }
          ]
        },
        {
          id: "d-2-1",
          title: "2.1 Color & Contrast",
          group: "2. Design",
          items: [
            { id: "d-2-1-1", text: "Normal body text (under 18pt / 14pt bold) has a contrast ratio of at least 4.5:1 against its background. (1.4.3)" },
            { id: "d-2-1-2", text: "Large text (18pt+ or 14pt+ bold) has a contrast ratio of at least 3:1 against its background. (1.4.3)" },
            { id: "d-2-1-3", text: "UI components (buttons, input borders, checkboxes, radio buttons) and meaningful icons have a contrast ratio of at least 3:1 against adjacent colors. (1.4.11) \u2B50" },
            { id: "d-2-1-4", text: "Focus indicators meet the 3:1 contrast ratio against surrounding colors. (1.4.11) \u2B50" },
            { id: "d-2-1-5", text: "Color is never the only means of conveying information, indicating an action, or distinguishing elements. (1.4.1)" },
            { id: "d-2-1-6", text: "Error, warning, and success states are distinguished by more than color \u2014 they include an icon, label, or text alongside any color change. (1.4.1)" },
            { id: "d-2-1-7", text: "Charts and data visualizations use patterns, labels, or textures in addition to color. (1.4.1)" },
            { id: "d-2-1-8", text: "Links within body text are distinguishable from surrounding text by more than color alone (e.g., underline). (1.4.1)" },
            { id: "d-2-1-9", text: "Hyperlinks are visually recognizable as links throughout the UI \u2014 through underline, distinct style, or other non-color cue. (1.4.1)" },
            { id: "d-2-1-10", text: "Disabled elements are clearly distinguishable as non-interactive. (Best practice)" }
          ]
        },
        {
          id: "d-2-2",
          title: "2.2 Typography",
          group: "2. Design",
          items: [
            { id: "d-2-2-1", text: "Text can be resized up to 200% without loss of content or functionality. (1.4.4)" },
            { id: "d-2-2-2", text: "Justified text is avoided in running body copy; it creates uneven spacing that impairs reading. (Best practice)" },
            { id: "d-2-2-3", text: "Line length for body text stays within a readable range (roughly 45\u201375 characters). (Best practice)" }
          ]
        },
        {
          id: "d-2-3",
          title: "2.3 Layout & Responsive Design",
          group: "2. Design",
          items: [
            { id: "d-2-3-1", text: "Use a simple, consistent layout. Visual hierarchy and navigation patterns are predictable across pages. (1.4.10)" },
            { id: "d-2-3-2", text: "Content is not locked to a single orientation (portrait or landscape) unless essential to the content type (e.g., a piano app). (1.3.4) \u2B50" },
            { id: "d-2-3-3", text: 'If an ellipsis (\u2026) is used to indicate truncated content, a mechanism exists for the user to view the full content (e.g., a "View More" link or expandable component). (Best practice / 1.4.4)' },
            { id: "d-2-3-4", text: "Touch targets (buttons, links, inputs) are large enough to tap accurately \u2014 minimum 24\xD724 CSS pixels, ideally 44\xD744. (Best practice)" }
          ]
        },
        {
          id: "d-2-4",
          title: "2.4 Focus & Keyboard Navigation",
          group: "2. Design",
          items: [
            { id: "d-2-4-1", text: "All interactive elements (links, buttons, inputs, dropdowns, modals) can be accessed and operated by keyboard alone. (2.1.1)" },
            { id: "d-2-4-2", text: "Keyboard focus is always visible. The focus indicator is clearly distinguishable from the unfocused state. (2.4.7)" },
            { id: "d-2-4-3", text: "Components that appear on hover or focus (tooltips, sub-menus) can be dismissed without moving focus (e.g., pressing Escape), and the user can hover over them without them disappearing. (1.4.13) \u2B50" }
          ]
        },
        {
          id: "d-2-5",
          title: "2.5 Interactive Components",
          group: "2. Design",
          items: [
            { id: "d-2-5-1", text: "Every interactive component has an accessible name (visible label or screen-reader label) that clearly describes its purpose. (4.1.2)" },
            { id: "d-2-5-2", text: "Where an interactive element has a visible text label, the accessible name includes that visible text verbatim. (2.5.3) \u2B50" },
            { id: "d-2-5-3", text: "Functionality that uses multipoint gestures (pinch-to-zoom, two-finger swipe) also has a single-pointer alternative. (2.5.1) \u2B50" },
            { id: "d-2-5-4", text: "Functionality triggered by device motion (shake, tilt) can also be triggered through a UI control, and motion triggering can be disabled. (2.5.4) \u2B50" }
          ]
        },
        {
          id: "d-2-6",
          title: "2.6 Motion, Animation & Timing",
          group: "2. Design",
          items: [
            { id: "d-2-6-1", text: "No content flashes more than 3 times per second. (2.3.1)" },
            { id: "d-2-6-2", text: "Any content that moves, blinks, or scrolls automatically for more than 5 seconds can be paused, stopped, or hidden by the user. (2.2.2)" },
            { id: "d-2-6-3", text: "Parallax effects, auto-playing carousels, and looping animations have a mechanism to pause or stop them. (2.2.2)" }
          ]
        },
        {
          id: "d-2-7",
          title: "2.7 Images, Icons & Design Annotations",
          group: "2. Design",
          items: [
            { id: "d-2-7-1", text: "Meaningful icons used without a visible text label are annotated in design files with their intended accessible label. (1.1.1 / 4.1.2)" },
            { id: "d-2-7-2", text: "Decorative icons adjacent to labeled text are annotated in design files as decorative so developers can mark them appropriately. (1.1.1)" },
            { id: "d-2-7-3", text: "Complex images (infographics, charts, elaborate data tables) include a suggested alt text or long description in the design annotation, or are flagged for a developer to add an extended description. (1.1.1)" },
            { id: "d-2-7-4", text: "Graphical objects that convey information (icons, charts, illustrations) meet the 3:1 non-text contrast requirement. (1.4.11) \u2B50" },
            { id: "d-2-7-5", text: "Images of text in UI components (badges, labels, tags) meet the 4.5:1 text contrast ratio. (1.4.3)" },
            { id: "d-2-7-6", text: "All embedded images and non-text content pass color contrast requirements before handoff. (1.4.3 / 1.4.11)" }
          ]
        }
      ]
    },
    {
      id: "wcag-developer",
      name: "WCAG 2.1 AA \u2014 Developers",
      fullName: "WCAG 2.1 AA Accessibility Checklist",
      audience: "Front-end Developers",
      sections: [
        {
          id: "dev-1-1",
          title: "1.1 Page Structure",
          group: "1. Semantic HTML & Structure",
          items: [
            { id: "dev-1-1-1", text: 'Every page has a unique, descriptive <title> that reflects the page name and site name (e.g., "Settings \u2013 My App"). (2.4.2)' },
            { id: "dev-1-1-2", text: "The page uses a single <main> element. Additional landmark elements (<header>, <nav>, <aside>, <footer>) are used where appropriate. (1.3.1)" },
            { id: "dev-1-1-3", text: 'Multiple <nav> regions are differentiated with aria-label (e.g., aria-label="Primary" and aria-label="Footer"). (1.3.1)' },
            { id: "dev-1-1-4", text: 'A "skip to main content" link is the first focusable element on the page, and it visibly appears on focus. (2.4.1)' },
            { id: "dev-1-1-5", text: "The DOM order matches the intended visual reading order. (1.3.2)" },
            { id: "dev-1-1-6", text: "Content meaning is never conveyed through CSS alone (e.g., pseudo-elements, background images, generated content). (1.3.1)" }
          ]
        },
        {
          id: "dev-1-2",
          title: "1.2 Semantic Elements",
          group: "1. Semantic HTML & Structure",
          items: [
            { id: "dev-1-2-1", text: "HTML elements are used for their intended purpose \u2014 <button> for actions, <a href> for navigation, <p> for paragraphs, lists for grouped items. No interactive behavior is applied to <div> or <span> elements without ARIA. (4.1.2)" },
            { id: "dev-1-2-2", text: "Tables are used for tabular data only \u2014 not for layout. Data tables include <caption>, <th> with scope attributes, and <thead>/<tbody> where appropriate. (1.3.1)" },
            { id: "dev-1-2-3", text: "<iframe> elements have a descriptive title attribute. (4.1.2)" },
            { id: "dev-1-2-4", text: 'SVG icons that convey meaning include a <title> element and role="img". Decorative SVGs use aria-hidden="true". (1.1.1)' },
            { id: "dev-1-2-5", text: "No duplicate id attributes exist on the same page. HTML is valid and well-formed. (4.1.1)" }
          ]
        },
        {
          id: "dev-2",
          title: "2. Language",
          items: [
            { id: "dev-2-1", text: 'The lang attribute is set on the <html> element and reflects the primary language of the page (e.g., lang="en"). (3.1.1)' },
            { id: "dev-2-2", text: "Inline content in a different language from the page is wrapped in an element with the correct lang attribute. (3.1.2)" }
          ]
        },
        {
          id: "dev-3",
          title: "3. Images & Media",
          items: [
            { id: "dev-3-1", text: "Every meaningful <img> has a non-empty alt attribute that describes its content or function. (1.1.1)" },
            { id: "dev-3-2", text: 'Decorative <img> elements use alt="" so screen readers skip them. (1.1.1)' },
            { id: "dev-3-3", text: 'Images used as buttons or links have alt text describing the action, not the visual (e.g., alt="Search" not alt="Magnifying glass"). (1.1.1)' },
            { id: "dev-3-4", text: "Complex images (charts, infographics, diagrams) have a long description \u2014 either in adjacent copy, a <figcaption>, or via aria-describedby pointing to a hidden description block. (1.1.1)" },
            { id: "dev-3-5", text: "<img> elements with text baked in (not logos or essential branding) are replaced with real HTML text where possible. (1.4.5)" }
          ]
        },
        {
          id: "dev-4-1",
          title: "4.1 Labels & Instructions",
          group: "4. Forms & Inputs",
          items: [
            { id: "dev-4-1-1", text: "Every form input is associated with a <label> via matching for/id attributes, or via aria-labelledby/aria-label. Placeholder text is not a substitute for a label. (1.3.1 / 3.3.2)" },
            { id: "dev-4-1-2", text: 'Required fields use aria-required="true" (or the native required attribute) and are visually marked as required by more than color alone. (1.3.1 / 1.4.1)' },
            { id: "dev-4-1-3", text: 'Input fields that collect personal data use the correct autocomplete attribute (e.g., autocomplete="email", autocomplete="given-name"). (1.3.5) \u2B50' },
            { id: "dev-4-1-4", text: "Grouped inputs (radio buttons, checkboxes) use <fieldset> and <legend> to communicate the group label. (1.3.1)" }
          ]
        },
        {
          id: "dev-4-2",
          title: "4.2 Validation & Errors",
          group: "4. Forms & Inputs",
          items: [
            { id: "dev-4-2-1", text: 'When a field fails validation, aria-invalid="true" is set on the input. (3.3.1)' },
            { id: "dev-4-2-2", text: "Error messages are programmatically associated with their field via aria-describedby. (3.3.1)" },
            { id: "dev-4-2-3", text: "Error messages are surfaced without requiring a page reload \u2014 focus moves to the error summary or the first invalid field. (3.3.1)" },
            { id: "dev-4-2-4", text: "For high-stakes actions (form submissions that trigger purchases, legal agreements, or account changes), users can review, correct, and confirm before the action is finalized. (3.3.4)" }
          ]
        },
        {
          id: "dev-5-1",
          title: "5.1 Keyboard Access",
          group: "5. Keyboard & Focus",
          items: [
            { id: "dev-5-1-1", text: "All interactive elements are reachable and operable by keyboard alone \u2014 using Tab, Shift+Tab, Enter, Space, and arrow keys as appropriate. (2.1.1)" },
            { id: "dev-5-1-2", text: "No keyboard trap exists \u2014 users can navigate into and out of every component with the keyboard. (2.1.2)" },
            { id: "dev-5-1-3", text: "Keyboard shortcuts that use a single character or printable key can be turned off or remapped by the user. (2.1.4) \u2B50" },
            { id: "dev-5-1-4", text: 'No positive tabindex values are used (e.g., tabindex="2"). Only tabindex="0" and tabindex="-1" are used, and only where necessary. (2.4.3)' }
          ]
        },
        {
          id: "dev-5-2",
          title: "5.2 Focus Management",
          group: "5. Keyboard & Focus",
          items: [
            { id: "dev-5-2-1", text: "A visible focus indicator is present on all interactive elements. :focus-visible is used in CSS so the indicator appears for keyboard users but not on mouse click. (2.4.7)" },
            { id: "dev-5-2-2", text: "The focus indicator has sufficient contrast \u2014 at least 3:1 against adjacent colors. (1.4.11) \u2B50" },
            { id: "dev-5-2-3", text: "Focus order follows the visual reading order and is logical. (2.4.3)" },
            { id: "dev-5-2-4", text: "Focus is never sent to a hidden, disabled, or non-interactive element. (2.4.3)" },
            { id: "dev-5-2-5", text: "When a modal or dialog opens, focus is moved to the first focusable element inside it (or the dialog container). When it closes, focus returns to the element that triggered it. (2.4.3)" },
            { id: "dev-5-2-6", text: "Focus is trapped inside open modals and dialogs \u2014 Tab cycles through focusable elements within the modal only, and pressing Escape closes it. (2.1.2)" }
          ]
        },
        {
          id: "dev-6-1",
          title: "6.1 ARIA Roles, States & Properties",
          group: "6. ARIA & Dynamic Content",
          items: [
            { id: "dev-6-1-1", text: "Custom interactive components (dropdowns, accordions, tabs, sliders, date pickers) use appropriate ARIA roles as defined in the ARIA Authoring Practices Guide (APG). (4.1.2)" },
            { id: "dev-6-1-2", text: "Interactive components expose their current state via ARIA attributes: aria-expanded, aria-selected, aria-checked, aria-pressed, aria-current, as applicable. (4.1.2)" },
            { id: "dev-6-1-3", text: 'aria-disabled="true" is used (instead of the disabled attribute) on components that should remain focusable but non-interactive. (4.1.2)' },
            { id: "dev-6-1-4", text: "aria-label and aria-labelledby are used only when a visible label cannot be provided. Prefer visible labels. (4.1.2)" },
            { id: "dev-6-1-5", text: "Where a visible text label exists, the accessible name of the component contains that visible text verbatim (not a different or additional string). (2.5.3) \u2B50" },
            { id: "dev-6-1-6", text: 'aria-hidden="true" is applied to decorative icons, duplicate content, and elements that should be invisible to screen readers. It is never applied to a focused or focusable element. (1.1.1)' }
          ]
        },
        {
          id: "dev-6-2",
          title: "6.2 Live Regions & Status",
          group: "6. ARIA & Dynamic Content",
          items: [
            { id: "dev-6-2-1", text: 'Status messages (success banners, error alerts, loading states, search result counts) are announced to screen readers via aria-live regions without moving focus. Use aria-live="polite" for non-urgent updates and aria-live="assertive" only for critical alerts. (4.1.3)' },
            { id: "dev-6-2-2", text: 'role="alert" is reserved for genuine, time-sensitive error or warning messages. (4.1.3)' },
            { id: "dev-6-2-3", text: "Dynamic content updates (filtering, sorting, pagination, infinite scroll) communicate the result to assistive technology \u2014 e.g., updating an aria-live region with a result count. (4.1.3)" }
          ]
        },
        {
          id: "dev-6-3",
          title: "6.3 Pointer & Motion Interaction",
          group: "6. ARIA & Dynamic Content",
          items: [
            { id: "dev-6-3-1", text: "No functionality is triggered on mousedown, touchstart, or pointerdown alone. Actions fire on the up event (mouseup, click) and can be cancelled by moving the pointer away before release. (2.5.2) \u2B50" },
            { id: "dev-6-3-2", text: "Functionality that requires multipoint or path-based gestures (swipe, pinch-zoom) has a single-pointer alternative (e.g., a button). (2.5.1) \u2B50" },
            { id: "dev-6-3-3", text: "Functionality triggered by device motion (shake, tilt) has a UI control alternative, and motion activation can be disabled. (2.5.4) \u2B50" }
          ]
        },
        {
          id: "dev-7-1",
          title: "7.1 Zoom & Reflow",
          group: "7. Responsive & Visual",
          items: [
            { id: "dev-7-1-1", text: "Font sizes are set in relative units (rem or em) so they scale with the user's browser font-size preference. (1.4.4)" },
            { id: "dev-7-1-2", text: "At 200% browser zoom, no content is lost, clipped, or requires horizontal scrolling to access. (1.4.4)" },
            { id: "dev-7-1-3", text: "At 400% browser zoom (equivalent to a 320px-wide viewport), all content reflows to a single column without horizontal scrolling. (1.4.10) \u2B50" }
          ]
        },
        {
          id: "dev-7-2",
          title: "7.2 Text Spacing",
          group: "7. Responsive & Visual",
          items: [
            { id: "dev-7-2-1", text: "When the following text spacing overrides are applied via user stylesheet or browser extension, no content is lost or overlapping: line height \u2265 1.5\xD7, letter spacing \u2265 0.12em, word spacing \u2265 0.16em, paragraph spacing \u2265 2em. (1.4.12) \u2B50" }
          ]
        },
        {
          id: "dev-7-3",
          title: "7.3 Orientation & Visibility",
          group: "7. Responsive & Visual",
          items: [
            { id: "dev-7-3-1", text: "Content is not restricted to a single orientation (portrait or landscape) unless the specific content type requires it. (1.3.4) \u2B50" },
            { id: "dev-7-3-2", text: "Content hidden off-screen with display:none or visibility:hidden is also hidden from assistive technology. Content only hidden visually (e.g., moved off-screen with CSS) remains accessible to screen readers. (1.3.1)" },
            { id: "dev-7-3-3", text: 'prefers-reduced-motion media query is implemented. Animations, transitions, and parallax effects are disabled or reduced when the user has enabled "Reduce Motion" in their OS. (Best practice / 2.3.3)' }
          ]
        },
        {
          id: "dev-8",
          title: "8. Audio, Video & Time-Based Media",
          items: [
            { id: "dev-8-1", text: "Prerecorded video includes accurate closed captions as a text track (.vtt file or equivalent). Auto-generated captions are corrected before publishing. (1.2.2)" },
            { id: "dev-8-2", text: "Prerecorded video with meaningful visual content includes an audio description track or a full text transcript. (1.2.5)" },
            { id: "dev-8-3", text: "Live video streams have real-time captions. (1.2.4)" },
            { id: "dev-8-4", text: "Audio-only content (podcasts, recordings) has a published text transcript. (1.2.1)" },
            { id: "dev-8-5", text: "The media player itself is fully keyboard accessible \u2014 all controls (play, pause, seek, volume, captions toggle) can be operated without a mouse. (2.1.1)" },
            { id: "dev-8-6", text: "Audio that auto-plays for more than 3 seconds exposes a keyboard-accessible mechanism to pause or mute it. (1.4.2)" }
          ]
        },
        {
          id: "dev-9",
          title: "9. Timing",
          items: [
            { id: "dev-9-1", text: "If a session time limit exists, users receive a warning before expiry and can extend or disable it. (2.2.1)" },
            { id: "dev-9-2", text: "Moving, blinking, or scrolling content that lasts more than 5 seconds has a pause/stop/hide control. (2.2.2)" },
            { id: "dev-9-3", text: "No content flashes more than 3 times per second. (2.3.1)" }
          ]
        }
      ]
    },
    {
      id: "ux-design",
      name: "UX Design Checklist",
      fullName: "UX Design Checklist",
      audience: "UX Designers",
      sections: [
        {
          id: "ux-1",
          title: "Before You Start Working",
          items: [
            { id: "ux-1-1", text: "Save the current version of your Figma file in the version history, or save a version before you start updating the file." },
            { id: "ux-1-2", text: "Include your name on the Cover." },
            { id: "ux-1-3", text: "On the Cover page, include the date (month and year) of the latest updates you've made to the Figma file (e.g., Jan 2023)." },
            { id: "ux-1-4", text: "Briefly describe your latest updates on the Cover along with the date." },
            { id: "ux-1-5", text: "Create pages for your main branch, and separate branches for iterations." },
            { id: "ux-1-6", text: "Add a status indicator to every Figma page. \u{1F7E3}\u{1F7E1}\u{1F7E2}\u{1F534}" }
          ]
        },
        {
          id: "ux-2",
          title: "Providing Context",
          items: [
            { id: "ux-2-1", text: "Include the Problem Statement on the main wireframes/specs page." },
            { id: "ux-2-2", text: "Provide a link to the Product team's Confluence page." },
            { id: "ux-2-3", text: "Include any Jira links, such as Stories." },
            { id: "ux-2-4", text: "Include the clients who are going to be impacted with this new feature/update." },
            { id: "ux-2-5", text: "Include any other reference links (e.g., analytics reports, research decks, design thinking process)." }
          ]
        },
        {
          id: "ux-3",
          title: "UX/UI Wireframes",
          items: [
            { id: "ux-3-1", text: "Finalize and organize the happy paths for every use case as flows." },
            { id: "ux-3-2", text: "Finalize and organize edge paths for every use case as flows." },
            { id: "ux-3-3", text: "Finalize and organize all unhappy paths and known error scenarios for every use case as flows/screens." },
            { id: "ux-3-4", text: "Indicate the possible states of all components (e.g., links, buttons, menu items, tooltips): hover, checked, etc." },
            { id: "ux-3-5", text: "Indicate the states of fields (e.g., error/success, messaging)." },
            { id: "ux-3-6", text: "Indicate the states of forms (e.g., error/success, messaging)." },
            { id: "ux-3-7", text: "Include all relevant empty states in the wireframes." },
            { id: "ux-3-8", text: "Create wireframes with native components for both Android and iOS. (Mobile only)" },
            { id: "ux-3-9", text: "Indicate all external touchpoints in the flow/wires (e.g., emails, messages through other channels, confirmation pages)." },
            { id: "ux-3-10", text: "Prepare responsive designs. (Web/Desktop only)" }
          ]
        },
        {
          id: "ux-4",
          title: "Specs/Annotations",
          items: [
            { id: "ux-4-1", text: "Label all frames with clear, logical names (e.g., Confirmation Email, Desktop - Enter New Password, Spinner Overlay, etc.)." },
            { id: "ux-4-2", text: "Include behaviors, notes, and other annotations under every screen for reference (e.g., UX Behaviors, Technical, Marketing, Customer Service, Customer touchpoints, Legal & Compliance, and Metrics & Data annotations)." },
            { id: "ux-4-3", text: "Add the default values of the inputs in the annotations (e.g., any data displayed by default in any inputs to reduce user interaction and load)." },
            { id: "ux-4-4", text: "Include links to all Roxbury Design System components in your annotations under every screen." },
            { id: "ux-4-5", text: "Provide your rationale and any applicable criteria for your design decisions in your annotations under every screen." }
          ]
        },
        {
          id: "ux-5",
          title: "Prototype(s)",
          items: [
            { id: "ux-5-1", text: "Create prototypes for every use case in a secondary branch \u2014 not the main branch." },
            { id: "ux-5-2", text: "Include prototypes or links to animations/interactions in your annotations to help clarify designs." },
            { id: "ux-5-3", text: "Include links to all prototypes in the introductory section of the main wireframes/specs page." }
          ]
        },
        {
          id: "ux-6",
          title: "Before Handoff",
          items: [
            { id: "ux-6-1", text: "Export all assets that developers need in the correct format, and include them in the package of handoff documents." },
            { id: "ux-6-2", text: "Provide links to the completed Confluence page on the introductory section of the main wireframes/specs page." },
            { id: "ux-6-3", text: "Ensure that all content is reviewed and approved by UX Writer(s) and follows our Copy guidelines." },
            { id: "ux-6-4", text: "Address all content or interaction feedback identified during the Legal & Compliance review." },
            { id: "ux-6-5", text: "Have one of our UX experts review and approve the interface and interactions." },
            { id: "ux-6-6", text: "Have the UX leads, UX Product Owner(s), and UX manager review and approve all designs." },
            { id: "ux-6-7", text: "Schedule a handoff meeting using the handoff meeting template." }
          ]
        },
        {
          id: "ux-7",
          title: "During the Handoff Meeting",
          items: [
            { id: "ux-7-1", text: "Provide an overview of flows, the structure of Figma files, and the context of every page design." },
            { id: "ux-7-2", text: "Explain how to read the CSS code in the Figma file." },
            { id: "ux-7-3", text: "Demo all prototypes." },
            { id: "ux-7-4", text: "Document any open issues, feedback, and next steps provided by handoff meeting attendees." },
            { id: "ux-7-5", text: "Discuss the Dev QA process and timeline." },
            { id: "ux-7-6", text: "Discuss UX's involvement in functional walkthroughs." },
            { id: "ux-7-7", text: "Obtain Product Owner approval on all designs/flows." }
          ]
        },
        {
          id: "ux-8",
          title: "After Handoff",
          items: [
            { id: "ux-8-1", text: "Email the handoff presentation and all project materials to all relevant stakeholders (e.g., Product Owner, Business leads)." },
            { id: "ux-8-2", text: "Upload the handoff presentation and all project materials to the related Jira Story and/or Epic for documentation." },
            { id: "ux-8-3", text: "Save the final approved version of your Figma file to the version history." },
            { id: "ux-8-4", text: "Discuss development timelines and your involvement in Design QA with the UX Manager and Product Owner(s)." }
          ]
        }
      ]
    }
  ];
  function totalItems(checklist) {
    return checklist.sections.reduce((n, s) => n + s.items.length, 0);
  }
  function checkedInIds(checkedItems, ids) {
    return ids.filter((id) => checkedItems[id]).length;
  }
  function allIds(checklist) {
    return checklist.sections.reduce((acc, s) => acc.concat(s.items.map((i) => i.id)), []);
  }
  function SelectionScreen({ onSelect }) {
    return /* @__PURE__ */ figma.widget.h(
      AutoLayout,
      {
        direction: "vertical",
        width: W,
        padding: 24,
        spacing: 16,
        fill: "#FFFFFF",
        cornerRadius: 12,
        stroke: "#E5E7EB",
        strokeWidth: 1
      },
      /* @__PURE__ */ figma.widget.h(Text, { fontSize: 20, fontWeight: 900, fill: "#0051A5", width: "fill-parent" }, "SELECT A CHECKLIST"),
      SELECTION_GROUPS.map((group) => /* @__PURE__ */ figma.widget.h(AutoLayout, { key: group.label, direction: "vertical", width: "fill-parent", spacing: 8 }, /* @__PURE__ */ figma.widget.h(Text, { fontSize: 12, fontWeight: 600, fill: "#333333", width: "fill-parent" }, group.label), group.ids.map((id) => {
        const cl = CHECKLISTS.find((c) => c.id === id);
        if (!cl) return null;
        return /* @__PURE__ */ figma.widget.h(
          AutoLayout,
          {
            key: cl.id,
            direction: "vertical",
            width: "fill-parent",
            padding: 16,
            spacing: 4,
            fill: "#F6F6F6",
            cornerRadius: 8,
            stroke: "#EDEEEE",
            strokeWidth: 1,
            onClick: () => onSelect(cl.id)
          },
          /* @__PURE__ */ figma.widget.h(Text, { fontSize: 14, fontWeight: 700, fill: "#333333", width: "fill-parent" }, cl.name),
          /* @__PURE__ */ figma.widget.h(Text, { fontSize: 12, fill: "#8E9089", width: "fill-parent" }, cl.audience)
        );
      })))
    );
  }
  function ChecklistHeader({ checklist, checkedItems }) {
    const total = totalItems(checklist);
    const checked = checkedInIds(checkedItems, allIds(checklist));
    return /* @__PURE__ */ figma.widget.h(AutoLayout, { direction: "vertical", width: "fill-parent", spacing: 4 }, /* @__PURE__ */ figma.widget.h(AutoLayout, { direction: "horizontal", width: "fill-parent", verticalAlignItems: "center", spacing: 8 }, /* @__PURE__ */ figma.widget.h(Text, { fontSize: 20, fontWeight: 900, fill: "#0051A5", width: "fill-parent" }, checklist.fullName.toUpperCase()), /* @__PURE__ */ figma.widget.h(Text, { fontSize: 16, fontWeight: 600, fill: "#333333" }, checked, "/", total)), /* @__PURE__ */ figma.widget.h(Text, { fontSize: 12, fill: "#333333", width: "fill-parent" }, checklist.audience));
  }
  function GroupLabel({ label }) {
    return /* @__PURE__ */ figma.widget.h(Text, { fontSize: 12, fontWeight: 600, fill: "#333333", width: "fill-parent" }, label);
  }
  function SectionRow({ section, isCollapsed, checkedItems, onToggleCollapse, onToggleItem }) {
    const sectionIds = section.items.map((i) => i.id);
    const checked = checkedInIds(checkedItems, sectionIds);
    const total = section.items.length;
    return /* @__PURE__ */ figma.widget.h(
      AutoLayout,
      {
        direction: "vertical",
        width: "fill-parent",
        padding: 16,
        spacing: 8,
        fill: "#F6F6F6",
        cornerRadius: 8,
        stroke: "#EDEEEE",
        strokeWidth: 1
      },
      /* @__PURE__ */ figma.widget.h(
        AutoLayout,
        {
          direction: "horizontal",
          width: "fill-parent",
          spacing: 4,
          verticalAlignItems: "center",
          onClick: onToggleCollapse
        },
        /* @__PURE__ */ figma.widget.h(Text, { fontSize: 12, fill: "#333333" }, isCollapsed ? "\u25B6" : "\u25BC"),
        /* @__PURE__ */ figma.widget.h(Text, { fontSize: 14, fontWeight: 700, fill: "#333333", width: "fill-parent" }, section.title),
        /* @__PURE__ */ figma.widget.h(Text, { fontSize: 10, fill: "#8E9089" }, checked, "/", total)
      ),
      !isCollapsed && /* @__PURE__ */ figma.widget.h(AutoLayout, { direction: "vertical", width: "fill-parent", spacing: 8 }, section.items.map((item) => {
        const isChecked = !!checkedItems[item.id];
        return /* @__PURE__ */ figma.widget.h(
          AutoLayout,
          {
            key: item.id,
            direction: "horizontal",
            width: "fill-parent",
            spacing: 12,
            verticalAlignItems: "start",
            onClick: () => onToggleItem(item.id)
          },
          /* @__PURE__ */ figma.widget.h(
            AutoLayout,
            {
              width: 16,
              height: 16,
              fill: isChecked ? "#0051A5" : "#FFFFFF",
              stroke: isChecked ? "#0051A5" : "#757575",
              cornerRadius: 4,
              verticalAlignItems: "center",
              horizontalAlignItems: "center"
            },
            isChecked && /* @__PURE__ */ figma.widget.h(Text, { fontSize: 10, fontWeight: 700, fill: "#FFFFFF" }, "\u2713")
          ),
          /* @__PURE__ */ figma.widget.h(
            Text,
            {
              fontSize: 12,
              fill: isChecked ? "#9CA3AF" : "#333333",
              width: "fill-parent",
              lineHeight: 14,
              textDecoration: isChecked ? "strikethrough" : "none"
            },
            item.text
          )
        );
      }))
    );
  }
  function ChecklistView({ checklist, checkedItems, collapsedSections, setCheckedItems, setCollapsedSections }) {
    function toggleItem(itemId) {
      setCheckedItems(__spreadProps(__spreadValues({}, checkedItems), { [itemId]: !checkedItems[itemId] }));
    }
    function toggleSection(sectionId) {
      setCollapsedSections(__spreadProps(__spreadValues({}, collapsedSections), { [sectionId]: !collapsedSections[sectionId] }));
    }
    const rows = [];
    let lastGroup = void 0;
    checklist.sections.forEach((section) => {
      if (section.group && section.group !== lastGroup) {
        lastGroup = section.group;
        rows.push({ type: "group", key: "g-" + section.group, label: section.group });
      }
      rows.push({ type: "section", key: section.id, section });
    });
    return /* @__PURE__ */ figma.widget.h(
      AutoLayout,
      {
        direction: "vertical",
        width: W,
        padding: 24,
        spacing: 16,
        fill: "#FFFFFF",
        cornerRadius: 12,
        stroke: "#E5E7EB",
        strokeWidth: 1
      },
      /* @__PURE__ */ figma.widget.h(ChecklistHeader, { checklist, checkedItems }),
      rows.map(
        (row) => row.type === "group" ? /* @__PURE__ */ figma.widget.h(GroupLabel, { key: row.key, label: row.label }) : /* @__PURE__ */ figma.widget.h(
          SectionRow,
          {
            key: row.key,
            section: row.section,
            isCollapsed: !!collapsedSections[row.section.id],
            checkedItems,
            onToggleCollapse: () => toggleSection(row.section.id),
            onToggleItem: toggleItem
          }
        )
      )
    );
  }
  function Widget() {
    const [checklistId, setChecklistId] = useSyncedState("checklistId", null);
    const [checkedItems, setCheckedItems] = useSyncedState("checkedItems", {});
    const [collapsedSections, setCollapsedSections] = useSyncedState("collapsedSections", {});
    const checklist = checklistId ? CHECKLISTS.find((c) => c.id === checklistId) : null;
    usePropertyMenu(
      checklist ? [
        { itemType: "action", tooltip: "Change Checklist", propertyName: "change" },
        { itemType: "separator" },
        { itemType: "action", tooltip: "Reset All Items", propertyName: "reset" },
        { itemType: "action", tooltip: "Expand All Sections", propertyName: "expand" },
        { itemType: "action", tooltip: "Collapse All Sections", propertyName: "collapse" }
      ] : [],
      ({ propertyName }) => {
        if (propertyName === "change") {
          setChecklistId(null);
          setCheckedItems({});
          setCollapsedSections({});
        } else if (propertyName === "reset") {
          setCheckedItems({});
        } else if (propertyName === "expand") {
          setCollapsedSections({});
        } else if (propertyName === "collapse") {
          if (checklist) {
            const allCollapsed = {};
            checklist.sections.forEach((s) => {
              allCollapsed[s.id] = true;
            });
            setCollapsedSections(allCollapsed);
          }
        }
      }
    );
    if (!checklist) {
      return /* @__PURE__ */ figma.widget.h(SelectionScreen, { onSelect: (id) => setChecklistId(id) });
    }
    return /* @__PURE__ */ figma.widget.h(
      ChecklistView,
      {
        checklist,
        checkedItems,
        collapsedSections,
        setCheckedItems,
        setCollapsedSections
      }
    );
  }
  widget.register(Widget);
})();
