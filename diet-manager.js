import {Component, Property} from '@wonderlandengine/api';

export class DietManager extends Component {
    static TypeName = 'diet-manager';

    static Properties = {
        // Object that has the Text component (your screen)
        textScreen: Property.object({ required: true })
    };

    init() {
        // 'welcome' | 'choose-starter' | 'choose-main' | 'finished' | 'classified'
        this.phase = 'welcome';

        this.textComp = null;

        // We still track selections, but only show counts
        this.selectedStarters = [];
        this.selectedMains = [];

        // Health counters
        this.healthyCount = 0;
        this.moderateCount = 0;
        this.unhealthyCount = 0;
    }

    start() {
        console.log('[DietManager] start');

        if (this.textScreen) {
            this.textComp = this.textScreen.getComponent('text');
        }
        if (!this.textComp) {
            console.error('[DietManager] No Text component found on textScreen.');
            return;
        }

        this._showWelcomeMessage();
    }

    /* ---------- Basic text helper ---------- */

    _setMessage(msg) {
        if (this.textComp) {
            console.log('[DietManager] setMessage:\n' + msg);
            this.textComp.text = msg;
        } else {
            console.error('[DietManager] _setMessage called but textComp is null');
        }
    }

    /* ---------- Health helpers ---------- */

    _addHealthTag(healthTag) {
        const tag = (healthTag || 'moderate').toLowerCase();
        if (tag === 'healthy') {
            this.healthyCount++;
        } else if (tag === 'unhealthy') {
            this.unhealthyCount++;
        } else {
            this.moderateCount++;
        }
    }

    _buildClassificationText() {
        const healthy = this.healthyCount;
        const moderate = this.moderateCount;
        const unhealthy = this.unhealthyCount;

        // Overall classification rule
        let overall = "MODERATE";

        if (unhealthy > healthy + 1) {
            overall = "UNHEALTHY";
        } else if (healthy > unhealthy + 1) {
            overall = "HEALTHY";
        } else {
            overall = "MODERATE";
        }

        // Very short summary + counts
        let text =
            "Classification:\n" +
            " " + overall + "\n" +
            "\n" +
            "Healthy: " + healthy +
            "  Moderate: " + moderate +
            "  Unhealthy: " + unhealthy + "\n";

        // Short suggestion block
        if (overall === "HEALTHY") {
            text +=
                "\n" +
                "Suggestion:\n" +
                "Good balance. Keep it up.";
        } else if (overall === "MODERATE") {
            text +=
                "\n" +
                "Suggestion:\n" +
                "Swap one fried / heavy dish\n" +
                "for Salad, Sweet Potato,\n" +
                "Vegan Meatballs or\n" +
                "Baked Eggplant.";
        } else { // UNHEALTHY
            text +=
                "\n" +
                "Suggestion:\n" +
                "Too many fried / heavy foods.\n" +
                "Replace items like French\n" +
                "Fries, Fried Rice, Fried\n" +
                "Chicken or Biryani with\n" +
                "Salad, Vegan Meatballs or\n" +
                "Baked Eggplant.";
        }

        return text;
    }

    /* ---------- Screens (all very short) ---------- */

    _showWelcomeMessage() {
        console.log('[DietManager] _showWelcomeMessage()');
        this.phase = 'welcome';
        this._setMessage(
            "Welcome to the diet planner.\n" +
            "\n" +
            "Whenever you are done with\n" +
            "a step, press YES to move on.\n" +
            "Press NO to stay or exit.\n" +
            "\n" +
            "Start a meal plan?\n" +
            "YES or NO"
        );
    }

    _showStarterIntro() {
        console.log('[DietManager] _showStarterIntro()');
        this.phase = 'choose-starter';
        this._setMessage(
            "Step 1: Starters\n" +
            "\n" +
            "Click starter posters to add\n" +
            "them to your meal.\n" +
            "\n" +
            "Press YES when done."
        );
    }

    _showStarterSelectionState() {
        console.log('[DietManager] _showStarterSelectionState()');
        this.phase = 'choose-starter';

        const count = this.selectedStarters.length;

        const msg =
            "Step 1: Starters\n" +
            "\n" +
            "Starters selected: " + count + "\n" +
            "\n" +
            "Click more starters to add.\n" +
            "Press YES to go to mains.\n" +
            "Press NO to stay here.";

        this._setMessage(msg);
    }

    _showMainSelectionScreen() {
        console.log('[DietManager] _showMainSelectionScreen()');
        this.phase = 'choose-main';

        const starterCount = this.selectedStarters.length;
        const mainCount = this.selectedMains.length;

        const msg =
            "Step 2: Main dishes\n" +
            "\n" +
            "Starters: " + starterCount + "\n" +
            "Mains: " + mainCount + "\n" +
            "\n" +
            "Click main posters to add.\n" +
            "\n" +
            "When your order is complete,\n" +
            "press YES to see your\n" +
            "classification.\n" +
            "Press NO to finish now.";

        this._setMessage(msg);
    }

    _showClassificationScreen() {
        console.log('[DietManager] _showClassificationScreen()');
        this.phase = 'classified';

        const classText = this._buildClassificationText();

        const msg =
            classText +
            "\n" +
            "\n" +
            "Press NO to close and finish.";

        this._setMessage(msg);
    }

    _showFinishMessage() {
        console.log('[DietManager] _showFinishMessage()');
        this.phase = 'finished';
        this._setMessage(
            "Thank you for using the\n" +
            "diet planner.\n" +
            "\n" +
            "You can now explore the\n" +
            "environment freely."
        );
    }

    /* ---------- YES / NO button API ---------- */

    onYesClicked() {
        console.log('[DietManager] onYesClicked() in phase', this.phase);

        if (this.phase === 'welcome') {
            // Start the flow: go to starters
            this._showStarterIntro();
        } else if (this.phase === 'choose-starter') {
            // Move from starters to mains
            this._showMainSelectionScreen();
        } else if (this.phase === 'choose-main') {
            // User finished the order → show classification
            this._showClassificationScreen();
        } else if (this.phase === 'classified') {
            // YES after classification: no action for now
            console.log('[DietManager] YES in classified (no action)');
        } else if (this.phase === 'finished') {
            console.log('[DietManager] YES in finished (no action)');
        }
    }

    onNoClicked() {
        console.log('[DietManager] onNoClicked() in phase', this.phase);

        if (this.phase === 'welcome') {
            // User does not want to create a diet
            this._showFinishMessage();
        } else if (this.phase === 'choose-starter') {
            // Stay in starter selection
            this._showStarterSelectionState();
        } else if (this.phase === 'choose-main') {
            // Finish without classification
            this._showFinishMessage();
        } else if (this.phase === 'classified') {
            // Close classification screen
            this._showFinishMessage();
        } else if (this.phase === 'finished') {
            console.log('[DietManager] NO in finished (no action)');
        }
    }

    /* ---------- Called by food items ---------- */

    handleFoodSelection(foodName, category, healthTag) {
        console.log('[DietManager] handleFoodSelection', foodName, category, healthTag);

        // Track health category for later classification
        this._addHealthTag(healthTag);

        if (category === 'starter') {
            this.selectedStarters.push(foodName);
            this._showStarterSelectionState();

        } else if (category === 'main') {
            this.selectedMains.push(foodName);
            this._showMainSelectionScreen();

        } else {
            const msgUnknown =
                "You selected: " + foodName + "\n" +
                "(" + category + ").\n" +
                "\n" +
                "This item is not marked as a\n" +
                "starter or main.";
            this._setMessage(msgUnknown);
        }
    }
}

