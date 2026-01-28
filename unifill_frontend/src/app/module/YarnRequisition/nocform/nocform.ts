import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButton } from 'primeng/radiobutton';
import { DatePicker } from 'primeng/datepicker';
import { Select } from 'primeng/select';

/* =======================
   MODELS (STRONGLY TYPED)
   ======================= */

export interface MillDetail {
  millCategory: string;
  colorName: string;
  useFor: string;
  consumptionLbs: number | null;
  yarnLbs: number | null;
  kintLbs: number | null;
  nocLbs: number | null;
  nocDateLbs: number | null;
}

export interface CottonBlendItem {
  label: string;
  percentage: number | null;
  lotNo: string;
  isInput: boolean;
}

export interface CountRow {
  [key: string]: number | null;
}

export interface CountData {
  sizeWisePcs: CountRow;
  gm: CountRow;
}

export interface YarnFormData {
  buyer: string;
  style: string;
  supplier: string;
  factoryName: string | null;
  qtyPcs: number | null;
  date: Date | null;
  cottonRemarks: string;

  knitMiss: number | null;
  good: number | null;

  aLine: number | null;
  knit: number | null;
  flat: number | null;
  poly: number | null;
  aop: number | null;
  bonOn: number | null;
  nylon: number | null;
  spandex: number | null;

  countBlueDizenWeight: string;
  countGreyDizenWeight: string;

  consumptionMadeBy: string;
  nocBasisBy: string;
  yc: string;

  process: 'ASM&TECH' | 'D GM&TECH';
}

@Component({
  selector: 'app-nocform',
  standalone: true,
  imports: [FormsModule, RadioButton, DatePicker, Select],
  templateUrl: './nocform.html',
  styleUrl: './nocform.scss'
})
export class Nocform implements OnInit {

  /* =======================
     FORM STATE
     ======================= */

  formData: YarnFormData = {
    buyer: '',
    style: '',
    supplier: '',
    factoryName: null,
    qtyPcs: null,
    date: null,
    cottonRemarks: '',

    knitMiss: null,
    good: null,

    aLine: null,
    knit: null,
    flat: null,
    poly: null,
    aop: null,
    bonOn: null,
    nylon: null,
    spandex: null,

    countBlueDizenWeight: '',
    countGreyDizenWeight: '',

    consumptionMadeBy: '',
    nocBasisBy: '',
    yc: '',
    process: 'ASM&TECH'
  };

  /* =======================
     TABLE DATA
     ======================= */

  millDetails: MillDetail[] = [];

  cottonBlendItems: CottonBlendItem[] = [];

  countBlue!: CountData;
  countGrey!: CountData;

  /* =======================
     DROPDOWNS
     ======================= */

  factoryOptions = [
    { label: 'Amishi API Sweater Ltd', value: 'amishi_api' },
    { label: 'Factory 1', value: 'factory_1' },
    { label: 'Factory 2', value: 'factory_2' }
  ];

  /* =======================
     LIFECYCLE
     ======================= */

  ngOnInit(): void {
    this.initMillDetails();
    this.initCottonBlend();
    this.initCountTables();
  }

  /* =======================
     INITIALIZERS
     ======================= */

  private initMillDetails(): void {
    this.millDetails = [
      this.createMillRow('100% BCI Cotton', 'red', 'body', 420, 100, 500),
      this.createMillRow('100% BCI Cotton', 'purple', 'rib'),
      this.createMillRow('100% BCI Cotton', 'green', 'rippen', 154, 0, 190),
      this.createMillRow('Nylon', 'blue', '', 200, 0, 200),
      this.createMillRow('Elastic', 'green', '', 180, 100, 190)
    ];
  }

  private initCottonBlend(): void {
    this.cottonBlendItems = [
      { label: 'VISCOSE RAYON %', percentage: null, lotNo: '', isInput: true },
      { label: 'VISCOSE RAYON %', percentage: 2.5, lotNo: '', isInput: true },
      { label: 'KNITTING WASTAGE %', percentage: null, lotNo: '', isInput: true },
      { label: 'EXTRA KNITTING %', percentage: 4.0, lotNo: '', isInput: false },
      { label: 'TERMA WASTAGE %', percentage: 1.7, lotNo: '', isInput: false }
    ];
  }

  private initCountTables(): void {
    this.countBlue = {
      sizeWisePcs: { s25: 250, s30: 300, s32: 300, s40: 400 },
      gm: { s25: 17.5, s30: 19, s32: null, s40: null }
    };

    this.countGrey = {
      sizeWisePcs: { w: null, l: null, s: null, xl: null },
      gm: { w: null, l: null, s: null, xl: null }
    };
  }

  /* =======================
     HELPERS
     ======================= */

  private createMillRow(
    category: string,
    color: string,
    useFor: string,
    yarn?: number,
    knit?: number,
    noc?: number
  ): MillDetail {
    return {
      millCategory: category,
      colorName: color,
      useFor,
      consumptionLbs: null,
      yarnLbs: yarn ?? null,
      kintLbs: knit ?? null,
      nocLbs: noc ?? null,
      nocDateLbs: 0
    };
  }

  calculateRowTotal(row: CountRow): number {
    return Object.values(row)
      .filter(v => typeof v === 'number')
      .reduce((sum, v) => sum + (v ?? 0), 0);
  }

  /* =======================
     TABLE ACTIONS
     ======================= */

  addMillDetail(): void {
    this.millDetails.push(this.createMillRow('', '', ''));
  }

  removeMillDetail(index: number): void {
    if (this.millDetails.length > 1) {
      this.millDetails.splice(index, 1);
    }
  }

  /* =======================
     FORM ACTIONS
     ======================= */

  onCancel(): void {
    console.warn('NOC Form cancelled');
  }

  onPreview(): void {
    console.table(this.millDetails);
    console.log('Preview payload:', this.buildSubmitPayload());
  }

  onSubmit(): void {
    const payload = this.buildSubmitPayload();
    console.log('Submitting NOC payload:', payload);
  }

  private buildSubmitPayload() {
    return {
      header: this.formData,
      millDetails: this.millDetails,
      cottonBlend: this.cottonBlendItems,
      countBlue: this.countBlue,
      countGrey: this.countGrey
    };
  }
}
