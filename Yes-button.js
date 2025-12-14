import {Component, Property} from '@wonderlandengine/api';

export class YesButton extends Component {
    static TypeName = 'yes-button';

    static Properties = {
        // Drag the DietManager object here in the editor
        dietManager: Property.object({ required: true })
    };

    start() {
        console.log('[YesButton] start');

        const cursor = this.object.getComponent('cursor-target');
        if (!cursor) {
            console.error('[YesButton] No cursor-target on this object!');
            return;
        }

        cursor.addClickFunction(() => {
            console.log('[YesButton] CLICK');

            if (!this.dietManager) {
                console.error('[YesButton] dietManager property is not set!');
                return;
            }

            const manager = this.dietManager.getComponent('diet-manager');
            if (!manager) {
                console.error('[YesButton] diet-manager component not found on the assigned object!');
                return;
            }

            manager.onYesClicked();
        });
    }
}

