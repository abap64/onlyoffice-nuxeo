// nuxeo-onlyoffice-edit-button.js — Vanilla Web Component
class NuxeoOnlyofficeEditButton extends HTMLElement {
  constructor() {
    super();
    this._document = null;
    this._config = {};
    this.attachShadow({ mode: 'open' });
  }

  set document(doc) {
    this._document = doc;
    this._fetchConfig();
  }
  
  get document() {
    return this._document;
  }

  connectedCallback() {
    this._render();
  }

  async _fetchConfig() {
    if (!this._document || !this._document.uid) {
      return;
    }
    try {
      const res = await fetch(`/nuxeo/api/v1/onlyoffice/filter/${this._document.uid}`, {
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });
      if (res.ok) {
        this._config = await res.json();
        console.log('[OnlyOffice] config for', this._document.uid, this._config);
        this._render();
      } else {
        console.error('[OnlyOffice] failed to load config', res.status);
      }
    } catch (err) {
      console.error('[OnlyOffice] error fetching config', err);
    }
  }
  
  _isAvailable() {
    if (!this._document) return false;
    if (this._document.type === 'Folder' || this._document.state === 'deleted') {
      return false;
    }
    if (this._config.mode === 'view' || this._config.mode === 'edit') {
      return true;
    }
    return false;
  }

  _isEditable(doc) {
    return !!doc && doc.type !== 'Folder' && doc.state !== 'deleted';
  }
  
  _label() {
    if (this._config.mode === 'view') {
      return 'Voir dans OnlyOffice';
    }
    if (this._config.mode === 'edit') {
      return 'Éditer dans OnlyOffice';
    }
    return 'OnlyOffice';
  }

  _edit = () => {
    const doc = this._document;
    if (doc && doc.uid) {
      const url = `/nuxeo/site/onlyedit/${doc.uid}`;
      console.log('[OnlyOffice] Opening editor for', url);
      window.open(url, '_blank');
    }
  };

  _render() {
    // build UI
    const available = this._isAvailable();
    const editable = this._isEditable(this._document);
    const label = this._label();

    // host shown/hidden
    this.style.display = editable ? 'inline-block' : 'none';
    this.style.display = available ? 'inline-block' : 'none';

    // shadow DOM
    this.shadowRoot.innerHTML = `
      <style>
        :host { font: inherit; }
        button {
         display: inline-flex; 
         align-items: center;
         border: 0; 
         cursor: pointer; 
         font: inherit;
         background-color: #fff;
        }
        button:disabled { opacity: .5; cursor: default; }
        img, svg { width: 48px; height: 48px; }
      </style>
      <nuxeo-tooltip for="onlyoffice-btn">${label}</nuxeo-tooltip>
      <button id="onlyoffice-btn" ${editable ? '' : 'disabled'} ${available ? '' : 'disabled'} >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
          <polygon points="4,19 16,14 28,19 16,24" fill="#E86F47"/>
          <polygon points="4,16 16,11 28,16 16,21" fill="#7DB641"/>
          <polygon points="4,13 16,8  28,13 16,18" fill="#61BEEB"/>
        </svg>
      </button>
    `;
    const btn = this.shadowRoot.querySelector('button');
    btn.onclick = this._edit;
  }
}

customElements.define('nuxeo-onlyoffice-edit-button', NuxeoOnlyofficeEditButton);
console.log('✅ nuxeo-onlyoffice-edit-button (vanilla) loaded');