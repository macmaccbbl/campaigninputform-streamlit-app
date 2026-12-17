/**
 * Site-wide settings. Change these here, not in the page code.
 */
export const site = {
  /** Public address of this deployment. Change to the real domain at launch. */
  url: 'https://auditrax-uat.vercel.app',
  email: 'hello@auditrax.vn',

  /** UAT only: shows the red "draft" strip and tells search engines not to index the site. */
  uat: true,

  /**
   * Company registration (ERC) details. They stay hidden in the footer until
   * `issued` is true, as the journey's trust guardrail requires.
   */
  registration: {
    issued: false,
    enterpriseCode: '',
    issuedBy: '',
    issuedOn: ''
  }
} as const;
