import { CheckCircle2, Wallet } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function PayoutsScreen() {
  const { user, sellerPayouts, requestPayout } = useMarketplace();

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Payouts" subtitle={user?.payoutMethod || 'Bank Transfer ••4812'} />

      <div className="screen-scroll" style={{ padding: '16px 16px 28px', gap: '16px' }}>
        <div
          style={{
            padding: '18px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Available for Withdrawal</div>
          <div style={{ fontSize: '30px', fontWeight: 700 }}>{formatCurrency(sellerPayouts.availableBalance)}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Pending clearance: {formatCurrency(sellerPayouts.pendingBalance)}
          </div>
          <button
            className="btn-primary"
            disabled={sellerPayouts.availableBalance <= 0}
            onClick={requestPayout}
            style={{ marginTop: '6px' }}
          >
            <Wallet size={16} />
            {sellerPayouts.availableBalance > 0 ? 'Withdraw Available Balance' : 'No Available Balance'}
          </button>
        </div>

        <div>
          <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '10px' }}>
            Payout History
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sellerPayouts.history.map((entry) => (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 600 }}>{entry.id}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {entry.date} · {entry.method}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>{formatCurrency(entry.amount)}</div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: entry.status === 'Paid' ? 'var(--success)' : 'var(--accent)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    <CheckCircle2 size={11} />
                    {entry.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
