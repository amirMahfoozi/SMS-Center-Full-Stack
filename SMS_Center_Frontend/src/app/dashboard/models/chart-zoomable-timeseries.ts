export class ChartZoomableTimeseries{
    public constructor(inputKey: string, inputValue: Number) {
        this.key = inputKey;
        this.value = inputValue;
    }

    public key: string;
    public value: Number;
}
