/* 
   Uva Trails - Destination Filtering & Tour Cost Estimator Logic
   Internet and Web Technologies (ICT 142-3) Individual Assignment
*/

document.addEventListener('DOMContentLoaded', () => {
    initDestinationsFilter();
    initTourEstimator();
});

/* --- Destination Page Card Filters --- */
function initDestinationsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const destCards = document.querySelectorAll('.dest-card');
    
    if (filterButtons.length > 0 && destCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active to current
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                
                destCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === cardCategory) {
                        card.style.display = 'flex';
                        // Add soft transition entry
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(10px)';
                        // Wait for transition before display none
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

/* --- Interactive Tour Cost Estimator Logic --- */
function initTourEstimator() {
    const form = document.getElementById('tour-estimator-form');
    if (!form) return;

    // Form inputs
    const destinationSelect = document.getElementById('est-destination');
    const durationInput = document.getElementById('est-duration');
    const durationVal = document.getElementById('est-duration-val');
    const travelersInput = document.getElementById('est-travelers');
    const activityCheckboxes = document.querySelectorAll('.activities-checkboxes input');

    // Outputs in Invoice card
    const outDestLabel = document.getElementById('out-dest-label');
    const outDestCost = document.getElementById('out-dest-cost');
    const outTravelers = document.getElementById('out-travelers');
    const outDuration = document.getElementById('out-duration');
    const outExtrasCost = document.getElementById('out-extras-cost');
    const outDiscount = document.getElementById('out-discount');
    const outTotal = document.getElementById('out-total');

    // Rates Definitions (in USD equivalent)
    const baseRates = {
        ella: { name: 'Ella Escapade', price: 45 },
        nine_arch: { name: 'Nine Arch Discovery', price: 25 },
        lipton: { name: 'Lipton\'s Tea Heritage', price: 35 },
        dunhinda: { name: 'Dunhinda Fall & Rainforest', price: 30 }
    };

    const activityRates = {
        hiking: 15,
        camping: 25,
        tea_plucking: 10,
        safari: 40
    };

    // Update Slider Label
    durationInput.addEventListener('input', () => {
        durationVal.textContent = durationInput.value + ' Day' + (durationInput.value > 1 ? 's' : '');
        calculateEstimate();
    });

    // Attach listener to all other controls
    destinationSelect.addEventListener('change', calculateEstimate);
    travelersInput.addEventListener('input', calculateEstimate);
    activityCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculateEstimate);
    });

    // Initial calculation
    calculateEstimate();

    function calculateEstimate() {
        // 1. Get Destination rate
        const destKey = destinationSelect.value;
        const destInfo = baseRates[destKey] || { name: 'Select Destination', price: 0 };
        const destBasePrice = destInfo.price;

        // 2. Travelers and Duration
        let travelersCount = parseInt(travelersInput.value) || 1;
        if (travelersCount < 1) travelersCount = 1;
        
        const days = parseInt(durationInput.value) || 1;

        // Calculate destination subtotal (base cost per day per traveler)
        const destinationSubtotal = destBasePrice * travelersCount * days;

        // 3. Extras (activities) - flat rate per traveler
        let extrasSubtotal = 0;
        activityCheckboxes.forEach(cb => {
            if (cb.checked) {
                const activityKey = cb.value;
                const rate = activityRates[activityKey] || 0;
                extrasSubtotal += rate * travelersCount;
            }
        });

        // 4. Discounts based on group size
        let discountPercent = 0;
        if (travelersCount >= 3 && travelersCount <= 5) {
            discountPercent = 10; // 10% discount for medium groups
        } else if (travelersCount > 5) {
            discountPercent = 20; // 20% discount for large groups
        }

        const subtotal = destinationSubtotal + extrasSubtotal;
        const discountAmount = subtotal * (discountPercent / 100);
        const finalTotal = subtotal - discountAmount;

        // 5. Update UI Invoice card
        outDestLabel.textContent = destInfo.name;
        outDestCost.textContent = `$${destinationSubtotal.toFixed(2)}`;
        outTravelers.textContent = `${travelersCount} Traveler${travelersCount > 1 ? 's' : ''}`;
        outDuration.textContent = `${days} Day${days > 1 ? 's' : ''}`;
        outExtrasCost.textContent = `$${extrasSubtotal.toFixed(2)}`;
        outDiscount.textContent = discountPercent > 0 ? `-${discountPercent}% (-$${discountAmount.toFixed(2)})` : '$0.00';
        outTotal.textContent = `$${finalTotal.toFixed(2)}`;
    }
}
