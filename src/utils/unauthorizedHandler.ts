class UnauthorizedHandler {
    private static instance: UnauthorizedHandler;
    private handler: (() => void) | null = null;
  
    private constructor() {}
  
    public static getInstance(): UnauthorizedHandler {
      if (!UnauthorizedHandler.instance) {
        UnauthorizedHandler.instance = new UnauthorizedHandler();
      }
      return UnauthorizedHandler.instance;
    }
  
    public setHandler(handler: () => void): void {
      this.handler = handler;
    }
  
    public triggerUnauthorized(): void {
      if (this.handler) {
        this.handler();
      }
    }
  }
  
  export default UnauthorizedHandler.getInstance();
  