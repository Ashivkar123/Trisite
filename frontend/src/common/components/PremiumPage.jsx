import React from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import Button from "./Button.jsx";
import "../styles/global.css";
import "../styles/premium.css";

export default function PremiumPage() {
  const { user, upgradeToPremium, downgradeToFree } = useAuth();

  if (!user) {
    return (
      <div className="premium-wrapper">
        <div className="premium-card">
          <h2 className="premium-title">Please Login</h2>
          <p className="premium-text">
            You need an account to manage your membership.
          </p>
          <a href="/auth/login" className="btn mt-4">
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="premium-wrapper">
      <div className="premium-card">
        <h2 className="premium-title">Premium Membership</h2>

        {user.isPremium ? (
          <>
            <p className="premium-success">
              🌟 You’re currently a <b>Premium Member</b> — ads disabled
              sitewide.
            </p>
            <Button variant="outline" onClick={downgradeToFree}>
              Cancel Premium
            </Button>
          </>
        ) : (
          <>
            <p className="premium-text">
              Upgrade to <b>Premium</b> to remove ads and support TriSite’s
              development.
            </p>

            <ul className="premium-features">
              <li>No ads across Blog, Forum, and Tools</li>
              <li>Access to exclusive premium forum topics</li>
              <li>Priority access to new tools</li>
            </ul>

            <Button onClick={upgradeToPremium}>Upgrade to Premium</Button>
          </>
        )}
      </div>
    </div>
  );
}
