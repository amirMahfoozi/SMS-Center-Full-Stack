export class PCardAlertModel {

    public constructor(succeeded?: boolean,
        message?: string,
        second?: number) {

        this.setAlert(succeeded, message, second);
    }

    public message!: string;

    public showAlert!: boolean;

    public alertClass: string[] = [];

    public title!: string;

    public seconds!: number;

    public lifeCount:number=0;
    public deadCount:number=0;

    private clearTimer: VoidFunction | undefined;

    public close() {
        this.clearTimer?.();

        const deadInterval = setInterval(() => {

            this.deadCount++;
            this.clearTimer?.();
            this.forceClose();

        }, 200);

        this.clearTimer = () => clearInterval(deadInterval);
    }

    public startTimer() {
        const lifeInterval = setInterval(() => {
            this.seconds -= 1;
            this.lifeCount++;
            if (this.seconds === 0) {
                this.alertClass.splice(1);
                this.clearTimer?.();
                this.close();
            }
        }, 1000);
        this.clearTimer = () => clearInterval(lifeInterval);
    }

    private forceClose() {
        this.showAlert = false;
        this.title = ``;
        this.alertClass = [];
        this.message = ``;
    }

    public setAlert(succeeded?: boolean, message?: string, second?: number) {

        this.forceClose();

        if (second == null) {
            this.seconds = 5;
        } else {
            this.seconds = second;
        }

        if (succeeded == null) {

            this.alertClass = [];
            this.title = ``;

        } else {

            if (succeeded) {

                this.alertClass.push(`alert-solid-success`);
                this.alertClass.push(`show`);
                this.title = `عملیات انجام شد`;

            } else {

                this.seconds = 10;
                this.alertClass.push(`alert-solid-danger`);
                this.alertClass.push(`show`);
                this.title = `خطا اتفاق افتاده است`;

            }

        }

        if (message == null || message == ``) {

            this.showAlert = false;
            this.message = ``;
            this.title = ``;

        } else {

            this.showAlert = true;
            this.message = message;
            this.startTimer();
        }
    }
}