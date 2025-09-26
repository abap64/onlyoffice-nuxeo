import { LitElement, html, css } from 'lit';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-document-action-button.js';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-document-action-button.js';
import '@nuxeo/nuxeo-ui-elements/nuxeo-button-styles.js';

export class OnlyOfficeEditorButton extends LitElement {
  static properties = { document: { type: Object } };
  static styles = css`:host{display:inline-block}button {@apply --nx-button; /* applique les styles Nuxeo */}`;
  constructor(){ super(); this.document = null; }
  _editWithOnlyOffice(){
    this.dispatchEvent(new CustomEvent('onlyoffice-edit', { detail: { doc: this.document }, bubbles: true, composed: true }));
  }
  render(){
    //return html`<nuxeo-document-action-button icon="icons:edit" label="Edit with OnlyOffice" @click=${this._editWithOnlyOffice}></nuxeo-document-action-button>`;
    return html`<button @click=${this._onClick}>Éditer dans OnlyOffice</button>
    `;
    }
}
customElements.define('onlyoffice-editor-button', OnlyOfficeEditorButton);
