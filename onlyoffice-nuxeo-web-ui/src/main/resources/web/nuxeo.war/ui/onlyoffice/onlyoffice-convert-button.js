import { LitElement, html, css } from 'lit';
import '@nuxeo/nuxeo-elements/nuxeo-operation.js';
//import '@polymer/paper-button/paper-button.js';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-button.js';
import '@nuxeo/nuxeo-ui-elements/nuxeo-button-styles.js';

export class OnlyOfficeConvertButton extends LitElement {
  static properties = { document: { type: Object } };
  constructor(){ super(); this.document = null; }
  _convert(){
    const op = this.shadowRoot.getElementById('convertOp');
    op.execute({ docId: this.document?.uid })
      .then(res => this.dispatchEvent(new CustomEvent('onlyoffice-converted', { detail: res, bubbles: true, composed: true })))
      .catch(err => this.dispatchEvent(new CustomEvent('onlyoffice-error', { detail: err, bubbles: true, composed: true })));
  }
  render(){
    return html`<nuxeo-operation id="convertOp" op="OnlyOffice.Convert"></nuxeo-operation><paper-button raised @click=${this._convert}>Convert</paper-button>`;
  }
}
customElements.define('onlyoffice-convert-button', OnlyOfficeConvertButton);
