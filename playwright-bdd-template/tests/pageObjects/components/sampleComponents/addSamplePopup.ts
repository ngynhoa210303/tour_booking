import { BasePageComponent } from '../../base.pageComponent';
import SampleFormComponent from './sampleFormComponent';
import type { SampleRow } from '../../pages/2_Sample/sample.page';

/**
 * POPUP COMPONENT: chứa HÀNH ĐỘNG trên popup (điền form, chọn dropdown...).
 * Locator lấy từ SampleFormComponent để dùng chung cho cả popup Thêm và Sửa.
 */
export default class AddSamplePopup extends BasePageComponent {
  get form() { return new SampleFormComponent(this.page); }

  /** Chỉ điền những trường có giá trị -> dùng được cho cả Thêm mới và Chỉnh sửa */
  async fillForm(data: Partial<SampleRow>) {
    if (data.code !== undefined) {
      await this.form.txt_code.fill(data.code);
      await this.form.txt_code.blur();
    }
    if (data.name !== undefined) {
      await this.form.txt_name.fill(data.name);
      await this.form.txt_name.blur();
    }
    if (data.status) {
      await this.form.cbb_status.click();
      await this.chooseOption(data.status);
    }
  }
}
