declare global {
  interface Window {
    FB: {
      init: (params: {
        appId: string;
        cookie: boolean;
        xfbml: boolean;
        version: string;
      }) => void;
      login: (
        callback: (response: {
          authResponse?: {
            accessToken: string;
            userID: string;
            expiresIn: number;
            signedRequest: string;
            graphDomain: string;
          };
          status: string;
        }) => void,
        options?: {
          scope?: string;
          return_scopes?: boolean;
          auth_type?: string;
        }
      ) => void;
      api: (
        path: string,
        method: string,
        params: any,
        callback: (response: any) => void
      ) => void;
    };
    fbAsyncInit: () => void;
  }
}

export {};

