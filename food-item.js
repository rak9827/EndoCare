import {Component, Property} from '@wonderlandengine/api';

export class FoodItem extends Component {
    static TypeName = 'food-item';

    static Properties = {
        // Name of this food, shown on the poster and on the main screen
        foodName: Property.string(""),

        // Category: 'starter', 'main', 'dessert', etc.
        category: Property.string("starter"),

        // Health tag: 'healthy', 'moderate', or 'unhealthy'
        healthTag: Property.string("moderate"),

        // Drag the object that has diet-manager (your Screen) here
        dietManager: Property.object({ required: true })
    };

    start() {
        /* ---- 1) Put the food name on the poster ---- */
        let textComp = this.object.getComponent('text');
        if (!textComp) {
            // If text is on a child (like Label), look there
            const children = this.object.children;
            for (let i = 0; i < children.length && !textComp; i++) {
                textComp = children[i].getComponent('text');
            }
        }

        if (textComp) {
            textComp.text = this.foodName;
        } else {
            console.warn('[FoodItem] No text component found on', this.object.name);
        }

        /* ---- 2) Set up clicking ---- */
        const cursor = this.object.getComponent('cursor-target');
        if (!cursor) {
            console.error('[FoodItem] No cursor-target on this object!');
            return;
        }

        cursor.addClickFunction(() => {
            console.log('[FoodItem] CLICK on', this.foodName);

            const mgrObj = this.dietManager;
            if (!mgrObj) {
                console.error('[FoodItem] dietManager property not set!');
                return;
            }

            const manager = mgrObj.getComponent('diet-manager');
            if (!manager) {
                console.error('[FoodItem] diet-manager not found on dietManager object!');
                return;
            }

            // Pass food name, category, and healthTag to DietManager
            manager.handleFoodSelection(this.foodName, this.category, this.healthTag);
        });
    }
}

