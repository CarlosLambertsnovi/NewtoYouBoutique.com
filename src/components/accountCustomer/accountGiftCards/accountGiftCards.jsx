import "./accountGiftCards.css"
import React from "react";

function AccountGiftCards() {
    return (
       <>
           <p className="account-subtitle">CADEAUBONNEN.</p>
           <p className="account-description">BEKIJK JE TEGOED OF VOEG EEN NIEUWE CODE TOE</p>


           <div className="account-section">
               <div className="giftcard-hero">
                   <div className="giftcard-column-left">
                   <p className="giftcard-hero-subtitle-left">BESCHIKBAAR TEGOED</p>
                   <p className="giftcard-hero-amount">€ 75,00</p>
                   <p className="giftcard-hero-expiration-date">GELDIG TOT 31 DEC 2027</p>
                   </div>

                   <div className="giftcard-column-right">
                       <p className="giftcard-hero-subtitle-right">NTY / CLUB CREDIT</p>
                       <p className="giftcard-wallet-id"># GC–0184</p>
                   </div>
               </div>

           </div>






           <div className="account-section">

               <div className="account-section-header">

                   <p className="account-section-title">
                       CODE TOEVOEGEN
                   </p>
               </div>

               <div className="giftcard-form-container">
               <input type="text"
                      placeholder="VUL JE CADEAUBONCODE IN"
                      className="giftcard-input" />

               <button className="giftcard-button">TEGOED TOEVOEGEN  →</button>
           </div>

           </div>

           <div className="account-section">

               <div className="account-section-header">

                   <p className="account-section-title">
                       GESCHIEDENIS
                   </p>


               </div>
           </div>




           </>
    )
}

export default AccountGiftCards;