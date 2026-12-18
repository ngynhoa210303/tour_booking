import { BasePageComponent } from '../../base.pageComponent';

/**
 * FORM COMPONENT: chỉ khai báo LOCATOR các trường trong popup Thêm/Sửa.
 * Quy ước tiền tố: txt_ (input) | cbb_ (dropdown) | rad_ (radio) | chk_ (checkbox) | btn_ | error_msg_
 */
export default class SampleFormComponent extends BasePageComponent {
  readonly txt_code = this.getFieldByLabel('Mã');
  readonly error_msg_code = this.getErrorMsgByLabel('Mã');
  readonly txt_name = this.getFieldByLabel('Tên');
  readonly error_msg_name = this.getErrorMsgByLabel('Tên');
  readonly cbb_status = this.getSelectByLabel('Trạng thái');
}
