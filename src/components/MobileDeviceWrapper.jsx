export function MobileDeviceWrapper({ children, theme = 'light' }) {
  return (
    <div className="app-stage">
      <div className="device-bezel">
        <div className="device-btn-left-top" aria-hidden="true" />
        <div className="device-btn-left-mid" aria-hidden="true" />
        <div className="device-btn-left-bot" aria-hidden="true" />
        <div className="device-btn-right" aria-hidden="true" />

        <div className="phone-shell" data-theme={theme}>
          <div className="dynamic-island" aria-hidden="true">
            <span className="dynamic-island-lens" />
          </div>

          {children}

          <div className="home-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
