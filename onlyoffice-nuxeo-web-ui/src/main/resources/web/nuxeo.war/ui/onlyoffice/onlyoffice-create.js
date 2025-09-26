import { LitElement, html, css } from 'lit';
import '@nuxeo/nuxeo-elements/nuxeo-operation.js';
//import '@polymer/paper-button/paper-button.js';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-button.js';
import '@nuxeo/nuxeo-ui-elements/nuxeo-button-styles.js';

export class OnlyOfficeCreate extends LitElement {
  static properties = { parent: { type: Object } };
  constructor(){ super(); this.parent = null; }
  _create(){
    const op = this.shadowRoot.getElementById('createOp');
    op.execute({ parent: this.parent?.uid })
      .then(res => this.dispatchEvent(new CustomEvent('onlyoffice-created', { detail: res, bubbles: true, composed: true })))
      .catch(err => this.dispatchEvent(new CustomEvent('onlyoffice-error', { detail: err, bubbles: true, composed: true })));
  }
  render(){
    return html`<nuxeo-operation id="createOp" op="OnlyOffice.Create"></nuxeo-operation><paper-button raised @click=${this._create}>Create OnlyOffice Doc</paper-button>`;
  }
}
customElements.define('onlyoffice-create', OnlyOfficeCreate);
