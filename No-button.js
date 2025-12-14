import {Component, Property} from '@wonderlandengine/api';

export class NoButton extends Component {
    static TypeName = 'no-button';

    static Properties = {
        // Drag the DietManager object here in the editor
        dietManager: Property.object({ required: true })
    };

    start() {
        console.log('[NoButton] start');

        const cursor = this.object.getComponent('cursor-target');
        if (!cursor) {
            console.error('[NoButton] No cursor-target on this object!');
            return;
        }

        cursor.addClickFunction(() => {
            console.log('[NoButton] CLICK');

            if (!this.dietManager) {
                console.error('[NoButton] dietManager property is not set!');
                return;
            }

            const manager = this.dietManager.getComponent('diet-manager');
            if (!manager) {
                console.error('[NoButton] diet-manager component not found on the assigned object!');
                return;
            }

            manager.onNoClicked();
        });
    }
}

